package com.disasterready.dto;

import com.disasterready.entity.DisasterSection;
import com.disasterready.util.JsonContent;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/** content is structured JSON. Its shape depends on sectionType (see SectionType). */
public record SectionDto(Long id, String sectionType, String title, JsonNode content, int displayOrder) {

    public static SectionDto from(DisasterSection s, ObjectMapper mapper) {
        return new SectionDto(s.getId(), s.getSectionType().name().toLowerCase(), s.getTitle(),
                JsonContent.parseOrText(mapper, s.getContent()), s.getDisplayOrder());
    }
}
