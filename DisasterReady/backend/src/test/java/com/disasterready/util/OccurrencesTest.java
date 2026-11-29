package com.disasterready.util;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.disasterready.entity.Recurrence;
import java.time.DayOfWeek;
import java.time.LocalDate;
import org.junit.jupiter.api.Test;

class OccurrencesTest {

    @Test
    void worldFirstAidDayIsTheSecondSaturdayOfSeptember() {
        int[][] expected = {{2026, 12}, {2027, 11}, {2028, 9}, {2029, 8}, {2030, 14}};
        for (int[] e : expected) {
            assertEquals(LocalDate.of(e[0], 9, e[1]),
                    Occurrences.inYear(Recurrence.ANNUAL_NTH_WEEKDAY, null, 9, null, DayOfWeek.SATURDAY, 2, e[0]));
        }
    }

    @Test
    void fixedDatesStayOnTheSameDay() {
        assertEquals(LocalDate.of(2026, 10, 13), Occurrences.inYear(Recurrence.ANNUAL_DATE, null, 10, 13, null, null, 2026));
        assertEquals(LocalDate.of(2027, 11, 5), Occurrences.inYear(Recurrence.ANNUAL_DATE, null, 11, 5, null, null, 2027));
        assertEquals(LocalDate.of(2026, 6, 5), Occurrences.inYear(Recurrence.ANNUAL_DATE, null, 6, 5, null, null, 2026));
    }

    @Test
    void leapDayFallsBackToTwentyEighthInOrdinaryYears() {
        assertEquals(LocalDate.of(2027, 2, 28), Occurrences.inYear(Recurrence.ANNUAL_DATE, null, 2, 29, null, null, 2027));
        assertEquals(LocalDate.of(2028, 2, 29), Occurrences.inYear(Recurrence.ANNUAL_DATE, null, 2, 29, null, null, 2028));
    }

    @Test
    void aMissingFifthWeekdayUsesTheLastOne() {
        assertEquals(LocalDate.of(2027, 2, 27),
                Occurrences.inYear(Recurrence.ANNUAL_NTH_WEEKDAY, null, 2, null, DayOfWeek.SATURDAY, 5, 2027));
    }

    @Test
    void oneTimeEventsOnlyHappenInTheirOwnYear() {
        LocalDate date = LocalDate.of(2026, 12, 1);
        assertEquals(date, Occurrences.inYear(Recurrence.ONE_TIME, date, null, null, null, null, 2026));
        assertNull(Occurrences.inYear(Recurrence.ONE_TIME, date, null, null, null, null, 2027));
    }

    @Test
    void incompleteRulesGiveNoDate() {
        assertNull(Occurrences.inYear(Recurrence.ANNUAL_DATE, null, null, null, null, null, 2026));
    }

    @Test
    void nextOccurrenceLooksIntoNextYearWhenTheDayHasPassed() {
        LocalDate today = LocalDate.of(2026, 11, 7);
        assertEquals(LocalDate.of(2027, 11, 5), Occurrences.nextOnOrAfter(Recurrence.ANNUAL_DATE, null, 11, 5, null, null, today));
        assertEquals(LocalDate.of(2027, 9, 11),
                Occurrences.nextOnOrAfter(Recurrence.ANNUAL_NTH_WEEKDAY, null, 9, null, DayOfWeek.SATURDAY, 2, today));
        assertEquals(today, Occurrences.nextOnOrAfter(Recurrence.ANNUAL_DATE, null, 11, 7, null, null, today));
        assertNull(Occurrences.nextOnOrAfter(Recurrence.ONE_TIME, LocalDate.of(2026, 1, 1), null, null, null, null, today));
    }
}
