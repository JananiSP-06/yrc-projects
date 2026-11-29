package com.disasterready.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "user_achievements")
public class UserAchievement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "achievement_name", nullable = false, length = 100)
    private String achievementName;

    @Column(name = "achieved_at", nullable = false)
    private Instant achievedAt = Instant.now();

    protected UserAchievement() {
    }

    public UserAchievement(User user, String achievementName) {
        this.user = user;
        this.achievementName = achievementName;
    }

    public Long getId() { return id; }
    public User getUser() { return user; }
    public String getAchievementName() { return achievementName; }
    public Instant getAchievedAt() { return achievedAt; }
}
