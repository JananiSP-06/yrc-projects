package com.disasterready.service;

import com.disasterready.dto.AchievementDto;
import com.disasterready.dto.QuizAttemptDto;
import com.disasterready.dto.UserDto;
import com.disasterready.entity.User;
import com.disasterready.exception.ResourceNotFoundException;
import com.disasterready.repository.QuizAttemptRepository;
import com.disasterready.repository.UserAchievementRepository;
import com.disasterready.repository.UserRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class UserService {

    private final UserRepository users;
    private final UserAchievementRepository achievements;
    private final QuizAttemptRepository attempts;

    public UserService(UserRepository users, UserAchievementRepository achievements, QuizAttemptRepository attempts) {
        this.users = users;
        this.achievements = achievements;
        this.attempts = attempts;
    }

    public UserDto profile(String email) {
        return UserDto.from(find(email));
    }

    public List<AchievementDto> achievements(String email) {
        User user = find(email);
        return achievements.findByUserIdOrderByAchievedAtDesc(user.getId()).stream().map(AchievementDto::from).toList();
    }

    /** The person's quiz history, newest first. */
    public List<QuizAttemptDto> quizAttempts(String email) {
        User user = find(email);
        return attempts.findByUserIdOrderByCompletedAtDesc(user.getId()).stream().map(QuizAttemptDto::from).toList();
    }

    private User find(String email) {
        return users.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("Account not found."));
    }
}
