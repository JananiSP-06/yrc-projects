package com.disasterready.util;

import java.util.Locale;

public final class Strings {

    private Strings() {
    }

    /** Emails are compared and stored in lower case, without surrounding spaces. */
    public static String normalizeEmail(String email) {
        return email == null ? null : email.trim().toLowerCase(Locale.ROOT);
    }
}
