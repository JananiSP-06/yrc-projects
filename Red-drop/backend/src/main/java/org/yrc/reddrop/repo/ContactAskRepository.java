package org.yrc.reddrop.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.yrc.reddrop.model.*;
import java.util.*;

public interface ContactAskRepository extends JpaRepository<ContactAsk, Long> {
    List<ContactAsk> findByDonorOrderByIdDesc(Donor donor);
    Optional<ContactAsk> findByIdAndDonor(Long id, Donor donor);
    Optional<ContactAsk> findByTrackingCode(String trackingCode);
    boolean existsByTrackingCode(String trackingCode);
}
