package com.disasterready.util;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import org.junit.jupiter.api.Test;

class AchievementsTest {

    @Test
    void eightyPercentIsTheCutOff() {
        assertTrue(Achievements.isPassing(4, 5));
        assertTrue(Achievements.isPassing(8, 10));
        assertFalse(Achievements.isPassing(3, 5));
        assertFalse(Achievements.isPassing(0, 0));
        assertTrue(Achievements.isPassing(5, 5));
    }

    @Test
    void firstScoringQuizEarnsQuizStarter() {
        assertEquals(List.of("Quiz Starter"), Achievements.fromQuiz(3, 5, 0, 13));
        assertEquals(List.of(), Achievements.fromQuiz(0, 5, 0, 13));
    }

    @Test
    void perfectScoreIsAwardedForEveryQuestionRight() {
        assertEquals(List.of("Quiz Starter", "Perfect Score"), Achievements.fromQuiz(5, 5, 1, 13));
    }

    @Test
    void explorerNeedsFiveDifferentQuizzesPassed() {
        assertFalse(Achievements.fromQuiz(4, 5, 4, 13).contains("Quiz Explorer"));
        assertTrue(Achievements.fromQuiz(4, 5, 5, 13).contains("Quiz Explorer"));
    }

    @Test
    void championNeedsEveryQuizPassed() {
        assertFalse(Achievements.fromQuiz(4, 5, 12, 13).contains("Quiz Champion"));
        assertTrue(Achievements.fromQuiz(4, 5, 13, 13).contains("Quiz Champion"));
        assertFalse(Achievements.fromQuiz(4, 5, 0, 0).contains("Quiz Champion"));
    }

    @Test
    void onlyGameAndLevelBadgesCanBeClaimed() {
        assertTrue(Achievements.isClaimable("Pathfinder"));
        assertTrue(Achievements.isClaimable("Disaster Champion"));
        assertFalse(Achievements.isClaimable("Perfect Score")); // server-awarded, cannot be claimed
        assertFalse(Achievements.isClaimable("Quiz Champion"));
        assertFalse(Achievements.isClaimable("Made Up Badge"));
        assertFalse(Achievements.isClaimable(null));
    }
}
