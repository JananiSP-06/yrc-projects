package org.yrc.reddrop.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

/**
 * A request asking a donor to donate. The requester follows it with trackingCode.
 * On ACCEPTED: the donor sees the requester's contact AND the requester sees the donor's contact.
 */
@Entity @Getter @Setter @NoArgsConstructor
public class ContactAsk {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(unique = true, nullable = false) private String trackingCode;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) private Donor donor;
    private String requesterName;
    private String requesterContact;
    @Column(length = 140) private String message;
    private String status = "PENDING"; // PENDING | ACCEPTED | DECLINED
    private Instant createdAt = Instant.now();
}
