package org.yrc.reddrop.web;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.yrc.reddrop.model.BloodRequest;
import org.yrc.reddrop.repo.BloodRequestRepository;
import org.yrc.reddrop.service.DonorService;
import org.yrc.reddrop.web.Dtos.*;

import java.util.List;

@RestController @RequestMapping("/api/requests") @RequiredArgsConstructor
public class BloodRequestController {
    private final BloodRequestRepository repo;
    private final DonorService donors;

    @GetMapping
    public List<BloodRequestOut> open() {
        return repo.findTop20ByFulfilledFalseOrderByIdDesc().stream().map(BloodRequestOut::from).toList();
    }

    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public BloodRequestOut create(@Valid @RequestBody BloodRequestIn in) {
        BloodRequest r = new BloodRequest();
        r.setBloodGroup(in.bloodGroup());
        r.setUnits(in.units());
        r.setLocation(in.location().trim());
        r.setUrgency(in.urgency());
        r.setNote(in.note());
        r.setAlerted(donors.countWilling(in.bloodGroup()));
        // Hook: notify the matching donors by email/SMS. Never include requester details.
        return BloodRequestOut.from(repo.save(r));
    }

    @PostMapping("/{id}/offers") @Transactional
    public BloodRequestOut offer(@PathVariable Long id) {
        BloodRequest r = repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Request not found"));
        r.setOffers(r.getOffers() + 1);
        return BloodRequestOut.from(r);
    }
}
