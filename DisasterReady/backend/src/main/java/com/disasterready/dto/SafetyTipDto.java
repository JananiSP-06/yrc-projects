package com.disasterready.dto;

import com.disasterready.entity.SafetyTip;

/** disasterId and disasterSlug are null for general tips. */
public record SafetyTipDto(Long id, String title, String description, String stage, Long disasterId, String disasterSlug) {

    public static SafetyTipDto from(SafetyTip t) {
        return new SafetyTipDto(t.getId(), t.getTitle(), t.getDescription(), t.getStage().name().toLowerCase(),
                t.getDisaster() == null ? null : t.getDisaster().getId(),
                t.getDisaster() == null ? null : t.getDisaster().getSlug());
    }
}
