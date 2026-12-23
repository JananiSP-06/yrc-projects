package org.yrc.reddrop.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.yrc.reddrop.model.BloodRequest;
import java.util.List;

public interface BloodRequestRepository extends JpaRepository<BloodRequest, Long> {
    List<BloodRequest> findTop20ByFulfilledFalseOrderByIdDesc();
    List<BloodRequest> findTop50ByOrderByIdDesc();
}
