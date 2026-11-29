package com.disasterready.dto;

import com.disasterready.entity.QuizOption;

/** Administrator view: shows which option is correct. Never use this for public responses. */
public record AdminOptionDto(Long id, String text, boolean correct) {

    public static AdminOptionDto from(QuizOption o) {
        return new AdminOptionDto(o.getId(), o.getOptionText(), o.isCorrect());
    }
}
