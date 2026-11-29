package com.disasterready.repository;

import com.disasterready.entity.SafetyTip;
import com.disasterready.entity.Stage;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SafetyTipRepository extends JpaRepository<SafetyTip, Long> {
    List<SafetyTip> findByDisasterId(Long disasterId);
    List<SafetyTip> findByStage(Stage stage);
    List<SafetyTip> findByDisasterIsNull();
}
