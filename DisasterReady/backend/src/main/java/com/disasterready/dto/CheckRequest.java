package com.disasterready.dto;

import jakarta.validation.constraints.NotNull;

/** One answer to check straight away, so a learner gets instant feedback on each question. */
public record CheckRequest(
        @NotNull(message = "questionId is required.") Long questionId,
        @NotNull(message = "optionId is required.") Long optionId) {
}
