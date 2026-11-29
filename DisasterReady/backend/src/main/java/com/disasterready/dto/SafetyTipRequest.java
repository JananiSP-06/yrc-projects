package com.disasterready.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/** disasterId is optional: leave it out for a general tip. */
public record SafetyTipRequest(
        @NotBlank(message = "Title is required.") @Size(max = 200) String title,
        @NotBlank(message = "Description is required.") @Size(max = 2000) String description,
        @NotBlank(message = "Stage is required (before, during or after).") String stage,
        Long disasterId) {
}
