package com.disasterready.dto;

import java.util.List;

/**
 * saved is true when the person was signed in and the attempt was stored in their history.
 * newAchievements lists badges earned by this attempt (empty for visitors who are not signed in).
 */
public record QuizResultDto(Long quizId, int score, int total, int percentage, List<QuestionResultDto> results,
                            boolean saved, List<String> newAchievements) {
}
