package com.disasterready.dto;

import com.disasterready.entity.Question;
import java.util.List;

/** A question as shown to a quiz taker: no correct answer and no explanation until they submit. */
public record QuestionDto(Long id, String text, List<OptionDto> options) {

    public static QuestionDto from(Question q) {
        return new QuestionDto(q.getId(), q.getQuestionText(), q.getOptions().stream().map(OptionDto::from).toList());
    }
}
