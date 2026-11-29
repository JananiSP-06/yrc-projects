package com.disasterready.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record OptionRequest(
        @NotBlank(message = "Option text is required.") @Size(max = 300) String optionText,
        boolean correct) {
}
