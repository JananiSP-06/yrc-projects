package com.disasterready.entity;

import com.disasterready.exception.BadRequestException;

/**
 * The parts of a disaster guide. Each section's content is JSON text:
 * KEY_MESSAGE: "text"          UNDERSTAND: {what, why, causes[], effects[], areas[], how[]}
 * WARNING_SIGNS: {note, signs[]}   BEFORE / AFTER: one row per group, items[]
 * DURING: [{text, key}]            NEVER / CHECKLIST: ["..."]
 * RELATED: ["slug", ...]           EXTRA: {"guide": "dch" | "sdr" | "heat"}
 * SOURCES: [{title, url}]
 */
public enum SectionType {
    KEY_MESSAGE, UNDERSTAND, WARNING_SIGNS, BEFORE, DURING, AFTER, NEVER, CHECKLIST, RELATED, EXTRA, SOURCES;

    public static SectionType parse(String value) {
        for (SectionType t : values()) {
            if (t.name().equalsIgnoreCase(value)) {
                return t;
            }
        }
        throw new BadRequestException("Unknown section type '" + value + "'.");
    }
}
