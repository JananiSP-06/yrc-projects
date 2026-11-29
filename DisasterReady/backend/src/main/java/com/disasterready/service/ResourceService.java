package com.disasterready.service;

import com.disasterready.dto.ResourceDto;
import com.disasterready.entity.EmergencyResource;
import com.disasterready.entity.ResourceCategory;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.disasterready.repository.EmergencyResourceRepository;

@Service
@Transactional(readOnly = true)
public class ResourceService {

    private final EmergencyResourceRepository resources;

    public ResourceService(EmergencyResourceRepository resources) {
        this.resources = resources;
    }

    public List<ResourceDto> list(String category) {
        List<EmergencyResource> found = (category == null || category.isBlank())
                ? resources.findAll(Sort.by("id"))
                : resources.findByCategory(ResourceCategory.parse(category));
        return found.stream().map(ResourceDto::from).toList();
    }
}
