package com.disasterready.exception;

/** Thrown for a request that is understood but not acceptable. Becomes HTTP 400. */
public class BadRequestException extends RuntimeException {
    public BadRequestException(String message) {
        super(message);
    }
}
