package com.disasterready.util;

import com.disasterready.entity.Recurrence;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.temporal.TemporalAdjusters;

/** Works out when an awareness day falls, from its repeat rule. Pure Java: no Spring, no database. */
public final class Occurrences {

    private Occurrences() {
    }

    /**
     * The date of the event in the given year, or null if it does not happen that year (a ONE_TIME event in another year,
     * or a rule with missing fields).
     */
    public static LocalDate inYear(Recurrence recurrence, LocalDate eventDate, Integer month, Integer day,
                                   DayOfWeek weekday, Integer weekOfMonth, int year) {
        switch (recurrence) {
            case ONE_TIME:
                return eventDate != null && eventDate.getYear() == year ? eventDate : null;
            case ANNUAL_DATE: {
                if (month == null || day == null) {
                    return null;
                }
                YearMonth ym = YearMonth.of(year, month);
                return ym.atDay(Math.min(day, ym.lengthOfMonth())); // 29 February becomes 28 February in other years
            }
            case ANNUAL_NTH_WEEKDAY: {
                if (month == null || weekday == null || weekOfMonth == null || weekOfMonth < 1) {
                    return null;
                }
                LocalDate first = LocalDate.of(year, month, 1);
                LocalDate nth = first.with(TemporalAdjusters.dayOfWeekInMonth(weekOfMonth, weekday));
                // If the month has no such weekday (for example a fifth Saturday), use the last one.
                return nth.getMonthValue() == month ? nth : first.with(TemporalAdjusters.lastInMonth(weekday));
            }
            default:
                return null;
        }
    }

    /** The first occurrence on or after {@code from}, or null if there is none. */
    public static LocalDate nextOnOrAfter(Recurrence recurrence, LocalDate eventDate, Integer month, Integer day,
                                          DayOfWeek weekday, Integer weekOfMonth, LocalDate from) {
        for (int year = from.getYear(); year <= from.getYear() + 1; year++) {
            LocalDate candidate = inYear(recurrence, eventDate, month, day, weekday, weekOfMonth, year);
            if (candidate != null && !candidate.isBefore(from)) {
                return candidate;
            }
        }
        return null;
    }
}
