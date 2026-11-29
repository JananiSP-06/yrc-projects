package com.disasterready.dto;

import com.disasterready.entity.AwarenessEvent;
import java.time.LocalDate;

/** date is the occurrence being shown. daysAway is only set for "upcoming" results. */
public record EventDto(Long id, String title, String description, String importance, String suggestedActivity,
                       String imageUrl, String recurrence, LocalDate date, Long daysAway) {

    public static EventDto of(AwarenessEvent e, LocalDate date, Long daysAway) {
        return new EventDto(e.getId(), e.getTitle(), e.getDescription(), e.getImportance(), e.getSuggestedActivity(),
                e.getImageUrl(), e.getRecurrence().name().toLowerCase(), date, daysAway);
    }
}
