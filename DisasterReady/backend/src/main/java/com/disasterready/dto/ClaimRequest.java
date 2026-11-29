package com.disasterready.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ClaimRequest(@NotBlank(message = "Badge name is required.") @Size(max = 100) String name) {
}
