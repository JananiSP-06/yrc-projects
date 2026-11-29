package com.disasterready.repository;

import com.disasterready.entity.AwarenessEvent;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AwarenessEventRepository extends JpaRepository<AwarenessEvent, Long> {
}
