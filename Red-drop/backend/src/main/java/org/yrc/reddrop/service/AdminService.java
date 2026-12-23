package org.yrc.reddrop.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.yrc.reddrop.model.*;
import org.yrc.reddrop.repo.*;
import org.yrc.reddrop.util.BloodGroups;
import org.yrc.reddrop.web.Dtos.Stats;

import java.time.LocalDate;
import java.util.*;

/** Aggregate numbers only. The admin never sees donor names or contact details. */
@Service @RequiredArgsConstructor @Transactional(readOnly = true)
public class AdminService {
    private final DonorRepository donors;
    private final ContactAskRepository asks;
    private final BloodRequestRepository requests;
    private final CampRepository camps;

    public Stats stats() {
        Map<String, Long> byGroup = new LinkedHashMap<>();
        BloodGroups.ALL.forEach(g -> byGroup.put(g, 0L));
        long available = 0, resting = 0, paused = 0;
        List<Donor> all = donors.findAll();
        for (Donor d : all) {
            byGroup.merge(d.getBloodGroup(), 1L, Long::sum);
            switch (d.status()) {
                case "AVAILABLE" -> available++;
                case "RESTING" -> resting++;
                default -> paused++;
            }
        }
        List<BloodRequest> reqs = requests.findAll();
        long fulfilled = reqs.stream().filter(BloodRequest::isFulfilled).count();
        long alerted = reqs.stream().mapToLong(BloodRequest::getAlerted).sum();
        long offers = reqs.stream().mapToLong(BloodRequest::getOffers).sum();
        List<ContactAsk> as = asks.findAll();
        long pending = as.stream().filter(a -> a.getStatus().equals("PENDING")).count();
        long accepted = as.stream().filter(a -> a.getStatus().equals("ACCEPTED")).count();
        long declined = as.stream().filter(a -> a.getStatus().equals("DECLINED")).count();
        return new Stats(all.size(), available, resting, paused, byGroup,
                reqs.size(), reqs.size() - fulfilled, fulfilled, alerted, offers,
                as.size(), pending, accepted, declined,
                camps.findByCampDateGreaterThanEqualOrderByCampDate(LocalDate.now()).size(), camps.count());
    }
}
