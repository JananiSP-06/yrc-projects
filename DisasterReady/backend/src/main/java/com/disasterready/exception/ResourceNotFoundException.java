package com.disasterready.exception;

/** Thrown when something the caller asked for does not exist. Becomes HTTP 404. */
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
