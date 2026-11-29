package com.disasterready.exception;

/** Too many failed sign-in attempts. Becomes HTTP 429. */
public class TooManyAttemptsException extends RuntimeException {
    public TooManyAttemptsException() {
        super("Too many failed sign-in attempts. Please wait 15 minutes and try again.");
    }
}
