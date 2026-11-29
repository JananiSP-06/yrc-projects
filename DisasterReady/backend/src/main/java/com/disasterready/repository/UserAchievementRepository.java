package com.disasterready.repository;

import com.disasterready.entity.UserAchievement;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserAchievementRepository extends JpaRepository<UserAchievement, Long> {
    List<UserAchievement> findByUserIdOrderByAchievedAtDesc(Long userId);
    boolean existsByUserIdAndAchievementName(Long userId, String achievementName);
    Optional<UserAchievement> findByUserIdAndAchievementName(Long userId, String achievementName);
}
