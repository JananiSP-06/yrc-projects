package com.disasterready.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

/** disasterSlug is optional: leave it out for a general quiz. */
public record QuizRequest(
        @NotBlank(message = "Title is required.") @Size(max = 200) String title,
        @Size(max = 500) String description,
        @NotBlank(message = "Category is required.") String category,
        String disasterSlug,
        @NotNull(message = "Questions are required.") @Size(min = 1, max = 50, message = "A quiz needs 1 to 50 questions.")
        List<@Valid QuestionRequest> questions) {
}
