package com.disasterready.service;

import com.disasterready.dto.DisasterDto;
import com.disasterready.dto.DisasterRequest;
import com.disasterready.dto.SectionDto;
import com.disasterready.dto.SectionRequest;
import com.disasterready.entity.Disaster;
import com.disasterready.entity.DisasterCategory;
import com.disasterready.entity.DisasterSection;
import com.disasterready.entity.SectionType;
import com.disasterready.exception.BadRequestException;
import com.disasterready.exception.DuplicateResourceException;
import com.disasterready.exception.ResourceNotFoundException;
import com.disasterready.repository.DisasterRepository;
import com.disasterready.repository.DisasterSectionRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Administrator actions on disasters and their guide sections. */
@Service
@Transactional
public class AdminDisasterService {

    private static final int MAX_CONTENT_LENGTH = 20_000;

    private final DisasterRepository disasters;
    private final DisasterSectionRepository sections;
    private final ObjectMapper mapper;

    public AdminDisasterService(DisasterRepository disasters, DisasterSectionRepository sections, ObjectMapper mapper) {
        this.disasters = disasters;
        this.sections = sections;
        this.mapper = mapper;
    }

    public DisasterDto create(DisasterRequest r) {
        String slug = r.slug().trim();
        String name = r.name().trim();
        if (disasters.findBySlug(slug).isPresent()) {
            throw new DuplicateResourceException("A disaster with the slug '" + slug + "' already exists.");
        }
        if (disasters.existsByName(name)) {
            throw new DuplicateResourceException("A disaster named '" + name + "' already exists.");
        }
        Disaster saved = disasters.save(new Disaster(name, slug, r.description().trim(),
                DisasterCategory.parse(r.category()), r.illustrationUrl().trim()));
        return DisasterDto.from(saved);
    }

    public DisasterDto update(Long id, DisasterRequest r) {
        Disaster d = findDisaster(id);
        String slug = r.slug().trim();
        String name = r.name().trim();
        disasters.findBySlug(slug).filter(other -> !other.getId().equals(id)).ifPresent(other -> {
            throw new DuplicateResourceException("A disaster with the slug '" + slug + "' already exists.");
        });
        disasters.findByName(name).filter(other -> !other.getId().equals(id)).ifPresent(other -> {
            throw new DuplicateResourceException("A disaster named '" + name + "' already exists.");
        });
        d.setName(name);
        d.setSlug(slug);
        d.setDescription(r.description().trim());
        d.setCategory(DisasterCategory.parse(r.category()));
        d.setIllustrationUrl(r.illustrationUrl().trim());
        return DisasterDto.from(disasters.save(d));
    }

    /** Deletes the disaster and all its sections and tips. Its quiz (if any) is kept as a general quiz. */
    public void delete(Long id) {
        disasters.delete(findDisaster(id));
    }

    public SectionDto addSection(Long disasterId, SectionRequest r) {
        Disaster d = findDisaster(disasterId);
        DisasterSection s = new DisasterSection(SectionType.parse(r.sectionType()), r.title().trim(), jsonText(r.content()), r.displayOrder());
        s.setDisaster(d);
        return SectionDto.from(sections.save(s), mapper);
    }

    public SectionDto updateSection(Long sectionId, SectionRequest r) {
        DisasterSection s = findSection(sectionId);
        s.setSectionType(SectionType.parse(r.sectionType()));
        s.setTitle(r.title().trim());
        s.setContent(jsonText(r.content()));
        s.setDisplayOrder(r.displayOrder());
        return SectionDto.from(sections.save(s), mapper);
    }

    public void deleteSection(Long sectionId) {
        sections.delete(findSection(sectionId));
    }

    /** Section content must be valid JSON. toString() of a parsed node is compact, valid JSON. */
    private String jsonText(JsonNode content) {
        if (content == null || content.isMissingNode() || content.isNull()) {
            throw new BadRequestException("Section content is required.");
        }
        String text = content.toString();
        if (text.length() > MAX_CONTENT_LENGTH) {
            throw new BadRequestException("Section content is too long (limit " + MAX_CONTENT_LENGTH + " characters).");
        }
        return text;
    }

    private Disaster findDisaster(Long id) {
        return disasters.findById(id).orElseThrow(() -> new ResourceNotFoundException("Disaster " + id + " was not found."));
    }

    private DisasterSection findSection(Long id) {
        return sections.findById(id).orElseThrow(() -> new ResourceNotFoundException("Section " + id + " was not found."));
    }
}
