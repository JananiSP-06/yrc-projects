package com.disasterready.dto;

import com.disasterready.entity.UserAchievement;
import java.time.Instant;

public record AchievementDto(String name, Instant achievedAt) {

    public static AchievementDto from(UserAchievement a) {
        return new AchievementDto(a.getAchievementName(), a.getAchievedAt());
    }
}
