package com.disasterready.repository;

import com.disasterready.entity.EmergencyResource;
import com.disasterready.entity.ResourceCategory;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmergencyResourceRepository extends JpaRepository<EmergencyResource, Long> {
    List<EmergencyResource> findByCategory(ResourceCategory category);
}
