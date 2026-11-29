package com.disasterready.dto;

import com.disasterready.entity.Disaster;

/** Summary used by lists and cards. category is lower case, for example "water". */
public record DisasterDto(Long id, String name, String slug, String description, String category, String illustrationUrl) {

    public static DisasterDto from(Disaster d) {
        return new DisasterDto(d.getId(), d.getName(), d.getSlug(), d.getDescription(),
                d.getCategory().name().toLowerCase(), d.getIllustrationUrl());
    }
}
