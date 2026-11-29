package com.disasterready.util;

import java.time.ZoneId;

public final class TimeZones {

    /** "Today" for awareness days and the daily tip is always the date in India. */
    public static final ZoneId INDIA = ZoneId.of("Asia/Kolkata");

    private TimeZones() {
    }
}
