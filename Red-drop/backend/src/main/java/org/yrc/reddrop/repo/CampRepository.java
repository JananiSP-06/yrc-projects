package org.yrc.reddrop.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.yrc.reddrop.model.Camp;
import java.time.LocalDate;
import java.util.List;

public interface CampRepository extends JpaRepository<Camp, Long> {
    List<Camp> findByCampDateGreaterThanEqualOrderByCampDate(LocalDate from);
}
