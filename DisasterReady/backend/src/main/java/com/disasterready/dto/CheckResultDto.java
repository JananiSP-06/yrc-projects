package com.disasterready.dto;

/** Feedback for one answered question. Only sent after the learner has chosen an option for that question. */
public record CheckResultDto(Long questionId, Long selectedOptionId, Long correctOptionId, boolean correct, String explanation) {
}
