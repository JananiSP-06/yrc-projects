package com.disasterready.controller;

import com.disasterready.dto.AchievementDto;
import com.disasterready.dto.ClaimRequest;
import com.disasterready.dto.QuizAttemptDto;
import com.disasterready.dto.UserDto;
import com.disasterready.service.AchievementService;
import com.disasterready.service.UserService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService users;
    private final AchievementService achievements;

    public UserController(UserService users, AchievementService achievements) {
        this.users = users;
        this.achievements = achievements;
    }

    @GetMapping("/profile")
    public UserDto profile(Authentication authentication) {
        return users.profile(authentication.getName());
    }

    @GetMapping("/achievements")
    public List<AchievementDto> achievements(Authentication authentication) {
        return users.achievements(authentication.getName());
    }

    /** Records a game or level badge earned in the browser. Only a fixed list of badge names is accepted. */
    @PostMapping("/achievements")
    @ResponseStatus(HttpStatus.CREATED)
    public AchievementDto claim(@Valid @RequestBody ClaimRequest request, Authentication authentication) {
        return achievements.claim(authentication.getName(), request.name());
    }

    @GetMapping("/quiz-attempts")
    public List<QuizAttemptDto> quizAttempts(Authentication authentication) {
        return users.quizAttempts(authentication.getName());
    }
}
