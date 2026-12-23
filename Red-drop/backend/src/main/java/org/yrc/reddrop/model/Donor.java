package org.yrc.reddrop.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

/** fullName, contact and manageToken are PRIVATE and never leave the server in a public response. */
@Entity @Getter @Setter @NoArgsConstructor
public class Donor {
    public static final int REST_DAYS = 90;

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(unique = true, nullable = false) private String code;
    private String fullName;
    private String contact;
    @Column(nullable = false) private String bloodGroup;
    @Column(nullable = false, length = 120) private String location; // free text typed by the donor
    private boolean available = true;
    private LocalDate lastDonated;
    @Column(nullable = false) private String manageToken;

    public LocalDate restingUntil() { return lastDonated == null ? null : lastDonated.plusDays(REST_DAYS); }

    /** AVAILABLE, RESTING (inside the 3-month gap) or PAUSED (donor switched off). */
    public String status() {
        if (!available) return "PAUSED";
        LocalDate until = restingUntil();
        return until != null && until.isAfter(LocalDate.now()) ? "RESTING" : "AVAILABLE";
    }
}
