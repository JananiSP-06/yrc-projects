package com.disasterready.entity;

import com.disasterready.exception.BadRequestException;

/** Groups used by the Explore page filters. JSON uses the lower-case name (for example "water"). */
public enum DisasterCategory {
    WATER, WEATHER, GEOLOGICAL, FIRE;

    public static DisasterCategory parse(String value) {
        for (DisasterCategory c : values()) {
            if (c.name().equalsIgnoreCase(value)) {
                return c;
            }
        }
        throw new BadRequestException("Unknown category '" + value + "'. Use one of: water, weather, geological, fire.");
    }
}
