package com.disasterready.dto;

import com.disasterready.entity.Question;
import java.util.List;

public record AdminQuestionDto(Long id, String text, String explanation, List<AdminOptionDto> options) {

    public static AdminQuestionDto from(Question q) {
        return new AdminQuestionDto(q.getId(), q.getQuestionText(), q.getExplanation(),
                q.getOptions().stream().map(AdminOptionDto::from).toList());
    }
}
