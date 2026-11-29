package com.disasterready.dto;

import com.disasterready.entity.EmergencyResource;

public record ResourceDto(Long id, String title, String description, String websiteUrl, String category) {

    public static ResourceDto from(EmergencyResource r) {
        return new ResourceDto(r.getId(), r.getTitle(), r.getDescription(), r.getWebsiteUrl(), r.getCategory().name().toLowerCase());
    }
}
