package com.disasterready.dto;

import com.disasterready.entity.Disaster;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.List;

/** Full guide: the summary plus all sections in display order. */
public record DisasterDetailDto(Long id, String name, String slug, String description, String category,
                                String illustrationUrl, List<SectionDto> sections) {

    public static DisasterDetailDto from(Disaster d, ObjectMapper mapper) {
        return new DisasterDetailDto(d.getId(), d.getName(), d.getSlug(), d.getDescription(),
                d.getCategory().name().toLowerCase(), d.getIllustrationUrl(),
                d.getSections().stream().<SectionDto>map(s -> SectionDto.from(s, mapper)).toList());
    }
}
