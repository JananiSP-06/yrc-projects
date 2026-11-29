package com.disasterready.repository;

import com.disasterready.entity.Disaster;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DisasterRepository extends JpaRepository<Disaster, Long> {
    Optional<Disaster> findBySlug(String slug);
    boolean existsByName(String name);
    Optional<Disaster> findByName(String name);
}
