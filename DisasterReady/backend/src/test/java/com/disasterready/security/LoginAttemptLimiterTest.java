package com.disasterready.security;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Duration;
import java.time.Instant;
import org.junit.jupiter.api.Test;

class LoginAttemptLimiterTest {

    private final Instant t0 = Instant.parse("2026-11-14T10:00:00Z");

    @Test
    void blocksAfterFiveFailuresOnly() {
        LoginAttemptLimiter l = new LoginAttemptLimiter();
        for (int i = 0; i < 4; i++) l.recordFailure("a@x.in", t0);
        assertFalse(l.isBlocked("a@x.in", t0));
        l.recordFailure("a@x.in", t0);
        assertTrue(l.isBlocked("a@x.in", t0));
        assertFalse(l.isBlocked("b@x.in", t0));
    }

    @Test
    void unblocksAfterWindowOrReset() {
        LoginAttemptLimiter l = new LoginAttemptLimiter();
        for (int i = 0; i < 5; i++) l.recordFailure("a@x.in", t0);
        assertFalse(l.isBlocked("a@x.in", t0.plus(Duration.ofMinutes(16))));
        for (int i = 0; i < 5; i++) l.recordFailure("a@x.in", t0);
        l.reset("a@x.in");
        assertFalse(l.isBlocked("a@x.in", t0));
    }
}
