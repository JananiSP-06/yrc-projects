package com.disasterready.service;

import com.disasterready.dto.DisasterDetailDto;
import com.disasterready.dto.DisasterDto;
import com.disasterready.entity.Disaster;
import com.disasterready.entity.DisasterCategory;
import com.disasterready.exception.ResourceNotFoundException;
import com.disasterready.repository.DisasterRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.List;
import java.util.Locale;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class DisasterService {

    private final DisasterRepository disasters;
    private final ObjectMapper mapper;

    public DisasterService(DisasterRepository disasters, ObjectMapper mapper) {
        this.disasters = disasters;
        this.mapper = mapper;
    }

    /** Optional filters: category (water, weather, geological, fire) and a search word. There are only a handful of rows. */
    public List<DisasterDto> list(String category, String search) {
        DisasterCategory wanted = (category == null || category.isBlank()) ? null : DisasterCategory.parse(category);
        String q = (search == null) ? "" : search.trim().toLowerCase(Locale.ROOT);
        return disasters.findAll(Sort.by("id")).stream()
                .filter(d -> wanted == null || d.getCategory() == wanted)
                .filter(d -> q.isEmpty() || (d.getName() + " " + d.getDescription()).toLowerCase(Locale.ROOT).contains(q))
                .map(DisasterDto::from)
                .toList();
    }

    public DisasterDetailDto getById(Long id) {
        return DisasterDetailDto.from(disasters.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Disaster " + id + " was not found.")), mapper);
    }

    public DisasterDetailDto getBySlug(String slug) {
        Disaster d = disasters.findBySlug(slug.toLowerCase(Locale.ROOT))
                .orElseThrow(() -> new ResourceNotFoundException("No disaster guide called '" + slug + "'."));
        return DisasterDetailDto.from(d, mapper);
    }
}
