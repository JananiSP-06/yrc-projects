package com.disasterready.controller;

import com.disasterready.dto.CheckRequest;
import com.disasterready.dto.CheckResultDto;
import com.disasterready.dto.QuizDto;
import com.disasterready.dto.QuizResultDto;
import com.disasterready.dto.QuizSummaryDto;
import com.disasterready.dto.SubmitRequest;
import com.disasterready.service.QuizService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/quizzes")
public class QuizController {

    private final QuizService quizzes;

    public QuizController(QuizService quizzes) {
        this.quizzes = quizzes;
    }

    @GetMapping
    public List<QuizSummaryDto> list(@RequestParam(required = false) String category,
                                     @RequestParam(required = false) String disaster) {
        return quizzes.list(category, disaster);
    }

    @GetMapping("/{id}")
    public QuizDto get(@PathVariable Long id) {
        return quizzes.get(id);
    }

    /** Instant feedback for one answered question. Open to everyone. */
    @PostMapping("/{id}/check")
    public CheckResultDto check(@PathVariable Long id, @Valid @RequestBody CheckRequest request) {
        return quizzes.check(id, request);
    }

    /** Open to everyone. Signed-in people also get the attempt saved to their history. */
    @PostMapping("/{id}/submit")
    public QuizResultDto submit(@PathVariable Long id, @Valid @RequestBody SubmitRequest request, Authentication authentication) {
        boolean signedIn = authentication != null && authentication.isAuthenticated()
                && !(authentication instanceof AnonymousAuthenticationToken);
        return quizzes.submit(id, request, signedIn ? authentication.getName() : null);
    }
}
