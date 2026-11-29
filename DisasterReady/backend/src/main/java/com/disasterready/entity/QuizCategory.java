package com.disasterready.entity;

import com.disasterready.exception.BadRequestException;

public enum QuizCategory {
    GENERAL, FLOODS, EARTHQUAKES, CYCLONES, HEATWAVES, FIRE_SAFETY, OTHER;

    public static QuizCategory parse(String value) {
        for (QuizCategory c : values()) {
            if (c.name().equalsIgnoreCase(value)) {
                return c;
            }
        }
        throw new BadRequestException("Unknown quiz category '" + value + "'.");
    }
}
