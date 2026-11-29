package com.disasterready.exception;

/** Wrong email or password. Always the same message so attackers cannot tell which was wrong. Becomes HTTP 401. */
public class InvalidCredentialsException extends RuntimeException {
    public InvalidCredentialsException() {
        super("Invalid email or password.");
    }
}
