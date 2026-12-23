package org.yrc.reddrop.web;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.yrc.reddrop.service.DonorService;
import org.yrc.reddrop.util.BloodGroups;
import org.yrc.reddrop.web.Dtos.*;

import java.util.List;

@RestController @RequestMapping("/api") @RequiredArgsConstructor
public class DonorController {
    private static final String TOKEN = "X-Donor-Token";
    private final DonorService svc;

    @PostMapping("/donors") @ResponseStatus(HttpStatus.CREATED)
    public RegisterResponse register(@Valid @RequestBody RegisterRequest r) { return svc.register(r); }

    @GetMapping("/donors/search")
    public List<DonorPublic> search(@RequestParam String group,
                                    @RequestParam(required = false) String location,
                                    @RequestParam(defaultValue = "true") boolean compatible,
                                    @RequestParam(defaultValue = "true") boolean availableOnly) {
        if (!group.matches(BloodGroups.REGEX))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown blood group");
        return svc.search(group, location, compatible, availableOnly);
    }

    @GetMapping("/donors/{code}")
    public DonorPublic get(@PathVariable String code) { return svc.get(code); }

    @PatchMapping("/donors/{code}")
    public DonorPublic update(@PathVariable String code, @RequestHeader(TOKEN) String token,
                              @Valid @RequestBody UpdateRequest r) { return svc.update(code, token, r); }

    @PostMapping("/donors/{code}/asks") @ResponseStatus(HttpStatus.CREATED)
    public AskCreated ask(@PathVariable String code, @Valid @RequestBody AskIn in) { return svc.ask(code, in); }

    @GetMapping("/donors/{code}/asks")
    public List<AskOut> asks(@PathVariable String code, @RequestHeader(TOKEN) String token) {
        return svc.listAsks(code, token);
    }

    @PutMapping("/donors/{code}/asks/{askId}")
    public AskOut decide(@PathVariable String code, @PathVariable Long askId,
                         @RequestHeader(TOKEN) String token, @RequestParam String status) {
        return svc.decide(code, token, askId, status);
    }

    /** Requester follows a request with the tracking code they received when asking. */
    @GetMapping("/track/{trackingCode}")
    public TrackOut track(@PathVariable String trackingCode) { return svc.track(trackingCode); }
}
