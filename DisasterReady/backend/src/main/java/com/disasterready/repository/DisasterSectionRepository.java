package com.disasterready.repository;

import com.disasterready.entity.DisasterSection;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DisasterSectionRepository extends JpaRepository<DisasterSection, Long> {
    List<DisasterSection> findByDisasterIdOrderByDisplayOrderAsc(Long disasterId);
}
