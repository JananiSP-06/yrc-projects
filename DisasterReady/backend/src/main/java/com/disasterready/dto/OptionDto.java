package com.disasterready.dto;

import com.disasterready.entity.QuizOption;

/** An answer choice as shown to a quiz taker. It deliberately has NO "correct" flag. */
public record OptionDto(Long id, String text) {

    public static OptionDto from(QuizOption o) {
        return new OptionDto(o.getId(), o.getOptionText());
    }
}
