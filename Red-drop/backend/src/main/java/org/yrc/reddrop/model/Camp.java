package org.yrc.reddrop.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity @Getter @Setter @NoArgsConstructor
public class Camp {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private String title;
    @Column(length = 200) private String location; // venue + address, free text
    private LocalDate campDate;
    private String timeRange;
}
