package com.disasterready.util;

import java.util.Map;

/** Quiz marking. Pure Java so it is easy to test. */
public final class Scoring {

    private Scoring() {
    }

    /**
     * Counts the questions where the chosen option is the correct option.
     * A question with no chosen option (skipped) counts as wrong.
     *
     * @param correctOptionByQuestion questionId to the id of its correct option
     * @param chosenOptionByQuestion  questionId to the id of the option the person picked
     */
    public static int countCorrect(Map<Long, Long> correctOptionByQuestion, Map<Long, Long> chosenOptionByQuestion) {
        int score = 0;
        for (Map.Entry<Long, Long> e : correctOptionByQuestion.entrySet()) {
            Long chosen = chosenOptionByQuestion.get(e.getKey());
            if (chosen != null && chosen.equals(e.getValue())) {
                score++;
            }
        }
        return score;
    }

    /** Whole-number percentage, 0 when there are no questions. */
    public static int percentage(int score, int total) {
        return total <= 0 ? 0 : Math.round(score * 100f / total);
    }
}
