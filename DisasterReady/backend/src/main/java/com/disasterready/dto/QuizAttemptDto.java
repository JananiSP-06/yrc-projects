package com.disasterready.dto;

import com.disasterready.entity.QuizAttempt;
import com.disasterready.util.Scoring;
import java.time.Instant;

public record QuizAttemptDto(Long quizId, String quizTitle, int score, int total, int percentage, Instant completedAt) {

    public static QuizAttemptDto from(QuizAttempt a) {
        return new QuizAttemptDto(a.getQuiz().getId(), a.getQuiz().getTitle(), a.getScore(), a.getTotalQuestions(),
                Scoring.percentage(a.getScore(), a.getTotalQuestions()), a.getCompletedAt());
    }
}
