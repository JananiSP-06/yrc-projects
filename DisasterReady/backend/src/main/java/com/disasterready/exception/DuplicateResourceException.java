package com.disasterready.exception;

/** Thrown when something unique already exists (for example an email). Becomes HTTP 409. */
public class DuplicateResourceException extends RuntimeException {
    public DuplicateResourceException(String message) {
        super(message);
    }
}
