package com.disasterready.dto;

/** One item of the emergency kit checklist. art is the frontend illustration key. */
public record KitItemDto(String id, String name, String why, String art) {
}
