package com.disasterready.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record SubmitRequest(
        @NotNull(message = "answers is required.")
        @Size(min = 1, max = 100, message = "Send between 1 and 100 answers.")
        List<@Valid AnswerRequest> answers) {
}
