package org.yrc.reddrop.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.yrc.reddrop.model.Donor;
import java.util.*;

public interface DonorRepository extends JpaRepository<Donor, Long> {
    Optional<Donor> findByCode(String code);
    boolean existsByCode(String code);
    List<Donor> findByBloodGroupIn(Collection<String> groups);
}
