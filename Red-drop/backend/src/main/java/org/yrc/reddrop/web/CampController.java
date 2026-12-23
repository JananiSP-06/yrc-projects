package org.yrc.reddrop.web;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.yrc.reddrop.model.Camp;
import org.yrc.reddrop.repo.CampRepository;

import java.time.LocalDate;
import java.util.List;

/** Public, read-only. Camps are added by the admin under /api/admin/camps. */
@RestController @RequestMapping("/api/camps") @RequiredArgsConstructor
public class CampController {
    private final CampRepository repo;

    @GetMapping
    public List<Camp> upcoming() { return repo.findByCampDateGreaterThanEqualOrderByCampDate(LocalDate.now()); }
}
