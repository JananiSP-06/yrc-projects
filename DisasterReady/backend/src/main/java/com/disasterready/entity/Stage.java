package com.disasterready.entity;

import com.disasterready.exception.BadRequestException;

/** Before, During or After a disaster. */
public enum Stage {
    BEFORE, DURING, AFTER;

    public static Stage parse(String value) {
        for (Stage s : values()) {
            if (s.name().equalsIgnoreCase(value)) {
                return s;
            }
        }
        throw new BadRequestException("Unknown stage '" + value + "'. Use one of: before, during, after.");
    }
}
