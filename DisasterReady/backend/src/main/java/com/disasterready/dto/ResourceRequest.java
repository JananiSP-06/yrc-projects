package com.disasterready.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ResourceRequest(
        @NotBlank(message = "Title is required.") @Size(max = 200) String title,
        @NotBlank(message = "Description is required.") @Size(max = 500) String description,
        @NotBlank(message = "Website address is required.") @Size(max = 500)
        @Pattern(regexp = "^https?://[^\\s]+$", message = "Website address must start with http:// or https:// and contain no spaces.") String websiteUrl,
        @NotBlank(message = "Category is required.") String category) {
}
