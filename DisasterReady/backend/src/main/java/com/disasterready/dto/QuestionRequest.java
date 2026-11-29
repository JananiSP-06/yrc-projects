package com.disasterready.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

/** A question needs 2 to 6 options, and exactly one of them must be marked correct. */
public record QuestionRequest(
        @NotBlank(message = "Question text is required.") @Size(max = 500) String questionText,
        @NotBlank(message = "An explanation is required.") @Size(max = 2000) String explanation,
        @NotNull(message = "Options are required.") @Size(min = 2, max = 6, message = "A question needs 2 to 6 options.")
        List<@Valid OptionRequest> options) {
}
