package com.disasterready.service;

import com.disasterready.dto.ResourceDto;
import com.disasterready.dto.ResourceRequest;
import com.disasterready.entity.EmergencyResource;
import com.disasterready.entity.ResourceCategory;
import com.disasterready.exception.ResourceNotFoundException;
import com.disasterready.repository.EmergencyResourceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AdminResourceService {

    private final EmergencyResourceRepository resources;

    public AdminResourceService(EmergencyResourceRepository resources) {
        this.resources = resources;
    }

    public ResourceDto create(ResourceRequest r) {
        EmergencyResource saved = resources.save(new EmergencyResource(r.title().trim(), r.description().trim(),
                r.websiteUrl().trim(), ResourceCategory.parse(r.category())));
        return ResourceDto.from(saved);
    }

    public ResourceDto update(Long id, ResourceRequest r) {
        EmergencyResource e = find(id);
        e.setTitle(r.title().trim());
        e.setDescription(r.description().trim());
        e.setWebsiteUrl(r.websiteUrl().trim());
        e.setCategory(ResourceCategory.parse(r.category()));
        return ResourceDto.from(resources.save(e));
    }

    public void delete(Long id) {
        resources.delete(find(id));
    }

    private EmergencyResource find(Long id) {
        return resources.findById(id).orElseThrow(() -> new ResourceNotFoundException("Resource " + id + " was not found."));
    }
}
