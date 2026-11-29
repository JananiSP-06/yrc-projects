package com.disasterready.dto;

import com.fasterxml.jackson.databind.JsonNode;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/** content is any JSON value. Its expected shape depends on sectionType (see SectionType). */
public record SectionRequest(
        @NotBlank(message = "sectionType is required.") String sectionType,
        @NotBlank(message = "Title is required.") @Size(max = 200) String title,
        @NotNull(message = "Content is required.") JsonNode content,
        @Min(value = 0, message = "displayOrder cannot be negative.") int displayOrder) {
}
