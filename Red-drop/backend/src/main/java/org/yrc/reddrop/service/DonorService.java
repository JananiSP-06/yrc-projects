package org.yrc.reddrop.service;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.yrc.reddrop.model.*;
import org.yrc.reddrop.repo.*;
import org.yrc.reddrop.util.BloodGroups;
import org.yrc.reddrop.web.Dtos.*;

import java.security.SecureRandom;
import java.util.List;
import java.util.UUID;

@Service @RequiredArgsConstructor @Transactional
public class DonorService {
    private static final SecureRandom RANDOM = new SecureRandom();
    private final DonorRepository donors;
    private final ContactAskRepository asks;

    public RegisterResponse register(RegisterRequest r) {
        Donor d = new Donor();
        d.setCode(newCode());
        d.setFullName(r.fullName().trim());
        d.setContact(r.contact().trim());
        d.setBloodGroup(r.bloodGroup());
        d.setLocation(r.location().trim());
        d.setAvailable(r.available() == null || r.available());
        d.setLastDonated(r.lastDonated());
        d.setManageToken(UUID.randomUUID().toString()); // demo: store a hash in production
        donors.save(d);
        return new RegisterResponse(DonorPublic.from(d), d.getManageToken());
    }

    private String newCode() {
        String c;
        do { c = "RD-" + (1000 + RANDOM.nextInt(9000)); } while (donors.existsByCode(c));
        return c;
    }

    private String newTrackingCode() {
        String c;
        do { c = UUID.randomUUID().toString().replace("-", "").substring(0, 10).toUpperCase(); }
        while (asks.existsByTrackingCode(c));
        return c;
    }

    @Transactional(readOnly = true)
    public DonorPublic get(String code) { return DonorPublic.from(find(code)); }

    /** location is matched as a case-insensitive "contains" on the free text the donor typed. */
    @Transactional(readOnly = true)
    public List<DonorPublic> search(String group, String location, boolean compatible, boolean availableOnly) {
        List<String> groups = compatible ? BloodGroups.donorsFor(group) : List.of(group);
        String q = location == null ? "" : location.trim().toLowerCase();
        return donors.findByBloodGroupIn(groups).stream()
                .filter(d -> q.isEmpty() || d.getLocation().toLowerCase().contains(q))
                .filter(d -> !availableOnly || d.status().equals("AVAILABLE"))
                .map(DonorPublic::from).toList();
    }

    /** Willing donors (available, not resting) who can give to the requested group. */
    @Transactional(readOnly = true)
    public int countWilling(String recipientGroup) {
        return (int) donors.findByBloodGroupIn(BloodGroups.donorsFor(recipientGroup)).stream()
                .filter(d -> d.status().equals("AVAILABLE")).count();
    }

    public DonorPublic update(String code, String token, UpdateRequest r) {
        Donor d = authorise(code, token);
        if (r.available() != null) d.setAvailable(r.available());
        if (r.lastDonated() != null) d.setLastDonated(r.lastDonated());
        if (r.location() != null && !r.location().isBlank()) d.setLocation(r.location().trim());
        return DonorPublic.from(d);
    }

    public AskCreated ask(String code, AskIn in) {
        Donor d = find(code);
        if (!d.status().equals("AVAILABLE"))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This donor is not available right now");
        ContactAsk a = new ContactAsk();
        a.setTrackingCode(newTrackingCode());
        a.setDonor(d);
        a.setRequesterName(in.requesterName().trim());
        a.setRequesterContact(in.requesterContact().trim());
        a.setMessage(in.message());
        asks.save(a);
        // Hook: tell the donor by email/SMS/push that a new request is waiting (no requester details).
        return new AskCreated(a.getTrackingCode());
    }

    @Transactional(readOnly = true)
    public List<AskOut> listAsks(String code, String token) {
        return asks.findByDonorOrderByIdDesc(authorise(code, token)).stream().map(AskOut::from).toList();
    }

    public AskOut decide(String code, String token, Long askId, String status) {
        Donor d = authorise(code, token);
        if (!List.of("ACCEPTED", "DECLINED").contains(status))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Status must be ACCEPTED or DECLINED");
        ContactAsk a = asks.findByIdAndDonor(askId, d)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Request not found"));
        a.setStatus(status);
        // Hook: notify the requester that the status changed.
        return AskOut.from(a);
    }

    /** What the requester sees on the Track page. */
    @Transactional(readOnly = true)
    public TrackOut track(String trackingCode) {
        ContactAsk a = asks.findByTrackingCode(trackingCode.trim().toUpperCase())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "No request with that code"));
        Donor d = a.getDonor();
        return new TrackOut(a.getTrackingCode(), d.getCode(), d.getBloodGroup(), d.getLocation(), a.getStatus(),
                "ACCEPTED".equals(a.getStatus()) ? d.getContact() : null, a.getMessage());
    }

    private Donor find(String code) {
        return donors.findByCode(code)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Donor not found"));
    }

    private Donor authorise(String code, String token) {
        Donor d = find(code);
        if (token == null || !d.getManageToken().equals(token))
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Invalid donor token");
        return d;
    }
}
