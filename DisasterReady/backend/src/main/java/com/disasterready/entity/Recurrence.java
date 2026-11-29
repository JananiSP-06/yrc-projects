package com.disasterready.entity;

/**
 * How an awareness day repeats. Dates are calculated from rules so they never go out of date.
 * ANNUAL_DATE: same day each year (for example 13 October).
 * ANNUAL_NTH_WEEKDAY: for example the second Saturday of September.
 * ONE_TIME: only on eventDate.
 */
public enum Recurrence {
    ANNUAL_DATE, ANNUAL_NTH_WEEKDAY, ONE_TIME
}
