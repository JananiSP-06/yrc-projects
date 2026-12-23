package org.yrc.reddrop.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity @Getter @Setter @NoArgsConstructor
public class BloodRequest {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private String bloodGroup;
    private int units;
    @Column(length = 200) private String location; // hospital + place, free text
    private String urgency;
    @Column(length = 100) private String note;
    private int alerted;
    private int offers;
    private boolean fulfilled;
    private Instant createdAt = Instant.now();
}
