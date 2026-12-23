package org.yrc.reddrop.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;
import org.yrc.reddrop.model.*;
import org.yrc.reddrop.repo.*;
import org.yrc.reddrop.util.BloodGroups;

import java.time.LocalDate;
import java.util.UUID;

/** Sample data so the demo is not empty. Turn off with SEED_DEMO_DATA=false. */
@Slf4j
@ConditionalOnProperty(name = "reddrop.seed-demo-data", havingValue = "true", matchIfMissing = true)
@Component @RequiredArgsConstructor
class DataSeeder implements CommandLineRunner {
    private final DonorRepository donors;
    private final CampRepository camps;
    private final BloodRequestRepository requests;

    @Override
    public void run(String... args) {
        if (donors.count() == 0) {
            Object[][] seed = {
                {"RD-4821", "O+", "Green Park", true, 140}, {"RD-1093", "A+", "Lake View Colony", true, 200},
                {"RD-7710", "B+", "Station Road", true, -1}, {"RD-3356", "O-", "Old Town", true, 230},
                {"RD-2208", "AB+", "Civil Lines", false, 290}, {"RD-9042", "A-", "Green Park", true, 250},
                {"RD-5517", "B-", "Lake View Colony", true, 170}, {"RD-6634", "O+", "Old Town", true, 18},
                {"RD-8120", "A+", "Station Road", true, 100}, {"RD-4479", "AB-", "Civil Lines", true, -1}};
            for (Object[] s : seed) {
                Donor d = new Donor();
                d.setCode((String) s[0]); d.setBloodGroup((String) s[1]); d.setLocation((String) s[2]);
                d.setAvailable((Boolean) s[3]);
                int ago = (Integer) s[4];
                d.setLastDonated(ago < 0 ? null : LocalDate.now().minusDays(ago));
                d.setFullName("Sample donor"); d.setContact("sample@example.org");
                d.setManageToken(UUID.randomUUID().toString());
                donors.save(d);
            }
            log.info("Demo data: added {} sample donors", seed.length);
        }
        // Camps are dated relative to today. Re-add them when none are upcoming (a database that survives restarts keeps old dates).
        if (camps.findByCampDateGreaterThanEqualOrderByCampDate(LocalDate.now()).isEmpty()) {
            camp("Youth Red Cross open camp", "Community hall, Old Town", 14, "9:00 am – 3:00 pm");
            camp("College campus drive", "Main auditorium, Lake View Colony", 28, "10:00 am – 4:00 pm");
            camp("Volunteers’ day camp", "Public library lawn, Green Park", 42, "9:30 am – 2:00 pm");
            log.info("Demo data: added 3 upcoming sample camps");
        }
        if (requests.count() == 0) {
            request("B+", 2, "City hospital, Station Road", "Today", "Planned surgery");
            request("O-", 1, "General hospital, Civil Lines", "Within hours", "Accident case, trauma ward");
            log.info("Demo data: added 2 sample emergency requests");
        }
    }

    private void camp(String t, String loc, int inDays, String time) {
        Camp c = new Camp();
        c.setTitle(t); c.setLocation(loc); c.setCampDate(LocalDate.now().plusDays(inDays)); c.setTimeRange(time);
        camps.save(c);
    }

    private void request(String g, int units, String loc, String urgency, String note) {
        BloodRequest r = new BloodRequest();
        r.setBloodGroup(g); r.setUnits(units); r.setLocation(loc); r.setUrgency(urgency); r.setNote(note);
        r.setAlerted((int) donors.findByBloodGroupIn(BloodGroups.donorsFor(g)).stream()
                .filter(d -> d.status().equals("AVAILABLE")).count());
        requests.save(r);
    }
}