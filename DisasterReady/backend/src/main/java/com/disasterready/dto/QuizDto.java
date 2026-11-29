package com.disasterready.dto;

import com.disasterready.entity.Quiz;
import java.util.List;

/** A quiz ready to take. Correct answers are NOT included. They are only revealed by the submit response. */
public record QuizDto(Long id, String title, String description, String category, String disasterSlug, List<QuestionDto> questions) {

    public static QuizDto from(Quiz q) {
        return new QuizDto(q.getId(), q.getTitle(), q.getDescription(), q.getCategory().name().toLowerCase(),
                q.getDisaster() == null ? null : q.getDisaster().getSlug(),
                q.getQuestions().stream().map(QuestionDto::from).toList());
    }
}
