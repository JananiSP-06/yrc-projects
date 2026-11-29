package com.disasterready.dto;

import jakarta.validation.constraints.NotNull;

/** optionId may be null for a question the person skipped. */
public record AnswerRequest(@NotNull(message = "questionId is required.") Long questionId, Long optionId) {
}
