package org.yrc.reddrop.web;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.yrc.reddrop.model.*;
import org.yrc.reddrop.repo.*;
import org.yrc.reddrop.service.AdminService;
import org.yrc.reddrop.web.Dtos.*;

import java.util.List;

/** Every /api/admin/** call needs the X-Admin-Key header (see AdminAuthInterceptor). */
@RestController @RequestMapping("/api/admin") @RequiredArgsConstructor
public class AdminController {
    private final AdminService svc;
    private final CampRepository camps;
    private final BloodRequestRepository requests;

    @GetMapping("/stats")
    public Stats stats() { return svc.stats(); }

    @GetMapping("/camps")
    public List<Camp> allCamps() { return camps.findAll(Sort.by(Sort.Direction.DESC, "campDate")); }

    @PostMapping("/camps") @ResponseStatus(HttpStatus.CREATED)
    public Camp addCamp(@Valid @RequestBody CampIn in) {
        Camp c = new Camp();
        c.setTitle(in.title().trim());
        c.setLocation(in.location().trim());
        c.setCampDate(in.campDate());
        c.setTimeRange(in.timeRange().trim());
        return camps.save(c);
    }

    @DeleteMapping("/camps/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCamp(@PathVariable Long id) { camps.deleteById(id); }

    @GetMapping("/requests")
    public List<BloodRequestOut> allRequests() {
        return requests.findTop50ByOrderByIdDesc().stream().map(BloodRequestOut::from).toList();
    }

    /** Closes an emergency request so it disappears from the public board. */
    @PutMapping("/requests/{id}/fulfilled") @Transactional
    public BloodRequestOut fulfil(@PathVariable Long id) {
        BloodRequest r = requests.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Request not found"));
        r.setFulfilled(true);
        return BloodRequestOut.from(r);
    }
}
