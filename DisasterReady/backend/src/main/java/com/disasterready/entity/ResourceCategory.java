package com.disasterready.entity;

import com.disasterready.exception.BadRequestException;

public enum ResourceCategory {
    ALERTS, WEATHER, DISASTER_MANAGEMENT, FIRST_AID, EVACUATION, EMERGENCY_SERVICE;

    public static ResourceCategory parse(String value) {
        for (ResourceCategory c : values()) {
            if (c.name().equalsIgnoreCase(value)) {
                return c;
            }
        }
        throw new BadRequestException("Unknown resource category '" + value + "'.");
    }
}
