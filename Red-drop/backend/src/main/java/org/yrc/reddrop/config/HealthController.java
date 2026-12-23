package org.yrc.reddrop.web;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.yrc.reddrop.repo.BloodRequestRepository;
import org.yrc.reddrop.repo.CampRepository;
import org.yrc.reddrop.repo.DonorRepository;

import javax.sql.DataSource;
import java.sql.Connection;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.Map;

/** Open /api/health in a browser to see if the server is up, which database it uses, and whether it has data. */
@RestController @RequestMapping("/api/health") @RequiredArgsConstructor
public class HealthController {
    private final DonorRepository donors;
    private final CampRepository camps;
    private final BloodRequestRepository requests;
    private final DataSource dataSource;
    @Value("${reddrop.seed-demo-data}") private boolean seedDemoData;

    @GetMapping
    public Map<String, Object> health() {
        Map<String, Object> m = new LinkedHashMap<>();
        try (Connection c = dataSource.getConnection()) {
            m.put("status", "ok");
            m.put("database", c.getMetaData().getDatabaseProductName());
            m.put("seedDemoData", seedDemoData);
            m.put("donors", donors.count());
            m.put("upcomingCamps", camps.findByCampDateGreaterThanEqualOrderByCampDate(LocalDate.now()).size());
            m.put("openRequests", requests.findTop20ByFulfilledFalseOrderByIdDesc().size());
        } catch (Exception e) {
            m.put("status", "database error");
            m.put("problem", e.getClass().getSimpleName());
        }
        return m;
    }
}