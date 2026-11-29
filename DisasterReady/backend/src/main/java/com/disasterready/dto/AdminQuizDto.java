package com.disasterready.dto;

import com.disasterready.entity.Quiz;
import java.util.List;

public record AdminQuizDto(Long id, String title, String description, String category, String disasterSlug,
                           List<AdminQuestionDto> questions) {

    public static AdminQuizDto from(Quiz q) {
        return new AdminQuizDto(q.getId(), q.getTitle(), q.getDescription(), q.getCategory().name().toLowerCase(),
                q.getDisaster() == null ? null : q.getDisaster().getSlug(),
                q.getQuestions().stream().map(AdminQuestionDto::from).toList());
    }
}
