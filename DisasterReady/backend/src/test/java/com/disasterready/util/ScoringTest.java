package com.disasterready.util;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.Map;
import org.junit.jupiter.api.Test;

class ScoringTest {

    @Test
    void countsOnlyMatchingAnswers() {
        assertEquals(2, Scoring.countCorrect(Map.of(1L, 10L, 2L, 20L), Map.of(1L, 10L, 2L, 20L)));
        assertEquals(1, Scoring.countCorrect(Map.of(1L, 10L, 2L, 20L), Map.of(1L, 10L, 2L, 21L)));
    }

    @Test
    void skippedAndUnknownAnswersDoNotScore() {
        assertEquals(1, Scoring.countCorrect(Map.of(1L, 10L, 2L, 20L), Map.of(1L, 10L)));
        assertEquals(0, Scoring.countCorrect(Map.of(1L, 10L), Map.of()));
        assertEquals(1, Scoring.countCorrect(Map.of(1L, 10L), Map.of(1L, 10L, 99L, 5L)));
    }

    @Test
    void percentageIsRoundedAndSafe() {
        assertEquals(80, Scoring.percentage(4, 5));
        assertEquals(33, Scoring.percentage(1, 3));
        assertEquals(0, Scoring.percentage(0, 0));
    }
}
