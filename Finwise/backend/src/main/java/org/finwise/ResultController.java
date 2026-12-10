package org.finwise;

import java.util.List;
import java.util.Set;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api")
public class ResultController {
    record Submission(String participant, String activity, int score) {}
    record Stats(long participants, List<ResultRepository.ActivityStat> activities) {}

    private final ResultRepository repo;
    ResultController(ResultRepository repo) { this.repo = repo; }

    @PostMapping("/results")
    @ResponseStatus(HttpStatus.CREATED)
    void add(@RequestBody Submission s) {
        if (s.participant() == null || !s.participant().matches("[a-z0-9]{6,20}")
                || s.activity() == null || !Set.of("quiz", "scam", "sim").contains(s.activity())
                || s.score() < 0 || s.score() > 100)
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        repo.save(new Result(s.participant(), s.activity(), s.score()));
    }

    @GetMapping("/stats")
    Stats stats() { return new Stats(repo.countParticipants(), repo.statsByActivity()); }
}
