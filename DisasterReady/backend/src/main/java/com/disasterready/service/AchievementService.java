package com.disasterready.service;

import com.disasterready.dto.AchievementDto;
import com.disasterready.entity.QuizAttempt;
import com.disasterready.entity.User;
import com.disasterready.entity.UserAchievement;
import com.disasterready.exception.BadRequestException;
import com.disasterready.exception.ResourceNotFoundException;
import com.disasterready.repository.QuizAttemptRepository;
import com.disasterready.repository.QuizRepository;
import com.disasterready.repository.UserAchievementRepository;
import com.disasterready.repository.UserRepository;
import com.disasterready.util.Achievements;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AchievementService {

    private final UserAchievementRepository achievements;
    private final QuizAttemptRepository attempts;
    private final QuizRepository quizzes;
    private final UserRepository users;

    public AchievementService(UserAchievementRepository achievements, QuizAttemptRepository attempts,
                              QuizRepository quizzes, UserRepository users) {
        this.achievements = achievements;
        this.attempts = attempts;
        this.quizzes = quizzes;
        this.users = users;
    }

    /**
     * Awards quiz badges after an attempt has been saved. Returns only the badges that are new.
     * Must be called after the attempt is flushed so it is included in the history.
     */
    @Transactional
    public List<String> awardAfterQuiz(User user, int score, int total) {
        Set<Long> passed = new HashSet<>();
        for (QuizAttempt a : attempts.findByUserIdOrderByCompletedAtDesc(user.getId())) {
            if (Achievements.isPassing(a.getScore(), a.getTotalQuestions())) {
                passed.add(a.getQuiz().getId());
            }
        }
        List<String> newlyAwarded = new ArrayList<>();
        for (String name : Achievements.fromQuiz(score, total, passed.size(), (int) quizzes.count())) {
            if (!achievements.existsByUserIdAndAchievementName(user.getId(), name)) {
                achievements.save(new UserAchievement(user, name));
                newlyAwarded.add(name);
            }
        }
        return newlyAwarded;
    }

    /**
     * Records a game or level badge earned in the browser. Only names in {@link Achievements#CLAIMABLE} are accepted.
     * Asking twice is fine: the existing badge is returned.
     */
    @Transactional
    public AchievementDto claim(String email, String name) {
        String badge = name == null ? "" : name.trim();
        if (!Achievements.isClaimable(badge)) {
            throw new BadRequestException("'" + badge + "' is not a badge you can record here.");
        }
        User user = users.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("Account not found."));
        UserAchievement existing = achievements.findByUserIdAndAchievementName(user.getId(), badge).orElse(null);
        if (existing != null) {
            return AchievementDto.from(existing);
        }
        return AchievementDto.from(achievements.save(new UserAchievement(user, badge)));
    }
}
