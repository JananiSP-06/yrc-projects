package com.disasterready.dto;

public record QuestionResultDto(Long questionId, Long selectedOptionId, Long correctOptionId, boolean correct, String explanation) {
}
