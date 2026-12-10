package org.finwise;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
public class Result {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private String participant;
    private String activity;
    private int score;
    private Instant createdAt = Instant.now();

    protected Result() {}
    public Result(String participant, String activity, int score) {
        this.participant = participant;
        this.activity = activity;
        this.score = score;
    }
}
