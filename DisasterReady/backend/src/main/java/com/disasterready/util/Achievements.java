package com.disasterready.util;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

/**
 * Badge rules. Pure Java: no Spring, no database, easy to test.
 * Names match frontend/src/data/badges.js.
 *
 * Quiz badges are awarded by the SERVER from real quiz results, so they cannot be faked.
 * Game and level badges are earned in the browser, so the server only records them when asked ("claimed").
 * They are for learning and fun, never for anything official.
 */
public final class Achievements {

    public static final String QUIZ_STARTER = "Quiz Starter";
    public static final String PERFECT_SCORE = "Perfect Score";
    public static final String QUIZ_EXPLORER = "Quiz Explorer";
    public static final String QUIZ_CHAMPION = "Quiz Champion";

    /** Badges a signed-in person may ask the server to record. Anything else is rejected. */
    public static final Set<String> CLAIMABLE = Set.of(
            "Scenario Star", "Sharp Eyes", "Pathfinder", "Kit Complete", "Pledge Taken",
            "Safety Beginner", "Preparedness Explorer", "Emergency Expert", "Disaster Champion");

    private Achievements() {
    }

    /** 80% or more counts as a pass (integer maths, so there are no rounding surprises). */
    public static boolean isPassing(int score, int total) {
        return total > 0 && score * 5 >= total * 4;
    }

    /**
     * Quiz badges earned by the latest attempt.
     *
     * @param distinctQuizzesPassed how many different quizzes the person has passed, counting this attempt
     * @param totalQuizzes          how many quizzes exist
     */
    public static List<String> fromQuiz(int score, int total, int distinctQuizzesPassed, int totalQuizzes) {
        List<String> earned = new ArrayList<>();
        if (score > 0) {
            earned.add(QUIZ_STARTER);
        }
        if (total > 0 && score == total) {
            earned.add(PERFECT_SCORE);
        }
        if (distinctQuizzesPassed >= 5) {
            earned.add(QUIZ_EXPLORER);
        }
        if (totalQuizzes > 0 && distinctQuizzesPassed >= totalQuizzes) {
            earned.add(QUIZ_CHAMPION);
        }
        return earned;
    }

    public static boolean isClaimable(String name) {
        return name != null && CLAIMABLE.contains(name);
    }
}
