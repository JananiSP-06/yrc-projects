package com.disasterready.dto;

import com.disasterready.entity.Quiz;

public record QuizSummaryDto(Long id, String title, String description, String category, String disasterSlug, int questionCount) {

    public static QuizSummaryDto from(Quiz q) {
        return new QuizSummaryDto(q.getId(), q.getTitle(), q.getDescription(), q.getCategory().name().toLowerCase(),
                q.getDisaster() == null ? null : q.getDisaster().getSlug(), q.getQuestions().size());
    }
}
