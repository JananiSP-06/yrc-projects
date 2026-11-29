package com.disasterready.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

/**
 * recurrence is one of: annual_date (needs monthOfYear and dayOfMonth), annual_nth_weekday (needs monthOfYear, weekday
 * such as saturday, and weekOfMonth 1 to 5) or one_time (uses eventDate only). eventDate is always required.
 */
public record EventRequest(
        @NotBlank(message = "Title is required.") @Size(max = 200) String title,
        @NotNull(message = "eventDate is required (YYYY-MM-DD).") LocalDate eventDate,
        @NotBlank(message = "Description is required.") @Size(max = 2000) String description,
        @Size(max = 2000) String importance,
        @Size(max = 2000) String suggestedActivity,
        @Size(max = 255) String imageUrl,
        @NotBlank(message = "Recurrence is required.") String recurrence,
        Integer monthOfYear,
        Integer dayOfMonth,
        String weekday,
        Integer weekOfMonth) {
}
