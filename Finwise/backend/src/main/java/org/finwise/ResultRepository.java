package org.finwise;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface ResultRepository extends JpaRepository<Result, Long> {
    interface ActivityStat { String getActivity(); long getAttempts(); double getAverage(); }

    @Query("select r.activity as activity, count(r) as attempts, avg(r.score) as average from Result r group by r.activity")
    List<ActivityStat> statsByActivity();

    @Query("select count(distinct r.participant) from Result r")
    long countParticipants();
}
