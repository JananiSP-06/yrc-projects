package com.disasterready.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/** Changes a quiz's details without touching its questions. */
public record QuizMetaRequest(
        @NotBlank(message = "Title is required.") @Size(max = 200) String title,
        @Size(max = 500) String description,
        @NotBlank(message = "Category is required.") String category,
        String disasterSlug) {
}
