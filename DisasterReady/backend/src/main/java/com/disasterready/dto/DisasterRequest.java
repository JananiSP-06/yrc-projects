package com.disasterready.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record DisasterRequest(
        @NotBlank(message = "Name is required.") @Size(max = 120, message = "Name must be 120 characters or fewer.") String name,
        @NotBlank(message = "Slug is required.") @Size(max = 120)
        @Pattern(regexp = "^[a-z0-9]+(-[a-z0-9]+)*$", message = "Slug may only contain lower-case letters, digits and single hyphens.") String slug,
        @NotBlank(message = "Description is required.") @Size(max = 2000, message = "Description must be 2000 characters or fewer.") String description,
        @NotBlank(message = "Category is required (water, weather, geological or fire).") String category,
        @NotBlank(message = "Illustration is required, for example svg:floods.") @Size(max = 255) String illustrationUrl) {
}
