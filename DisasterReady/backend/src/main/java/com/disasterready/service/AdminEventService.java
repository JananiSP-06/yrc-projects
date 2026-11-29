package com.disasterready.service;

import com.disasterready.dto.EventDto;
import com.disasterready.dto.EventRequest;
import com.disasterready.entity.AwarenessEvent;
import com.disasterready.entity.Recurrence;
import com.disasterready.exception.BadRequestException;
import com.disasterready.exception.ResourceNotFoundException;
import com.disasterready.repository.AwarenessEventRepository;
import java.time.DateTimeException;
import java.time.DayOfWeek;
import java.time.YearMonth;
import java.util.Locale;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AdminEventService {

    private final AwarenessEventRepository events;

    public AdminEventService(AwarenessEventRepository events) {
        this.events = events;
    }

    public EventDto create(EventRequest r) {
        AwarenessEvent e = new AwarenessEvent(r.title().trim(), r.eventDate(), r.description().trim());
        apply(e, r);
        return toDto(events.save(e));
    }

    public EventDto update(Long id, EventRequest r) {
        AwarenessEvent e = events.findById(id).orElseThrow(() -> new ResourceNotFoundException("Event " + id + " was not found."));
        e.setTitle(r.title().trim());
        e.setEventDate(r.eventDate());
        e.setDescription(r.description().trim());
        apply(e, r);
        return toDto(events.save(e));
    }

    public void delete(Long id) {
        events.delete(events.findById(id).orElseThrow(() -> new ResourceNotFoundException("Event " + id + " was not found.")));
    }

    /** Copies the optional fields and checks the repeat rule is complete and sensible. */
    private void apply(AwarenessEvent e, EventRequest r) {
        Recurrence rec = parseRecurrence(r.recurrence());
        e.setImportance(blankToNull(r.importance()));
        e.setSuggestedActivity(blankToNull(r.suggestedActivity()));
        e.setImageUrl(blankToNull(r.imageUrl()));
        e.setRecurrence(rec);
        e.setMonthOfYear(null);
        e.setDayOfMonth(null);
        e.setWeekday(null);
        e.setWeekOfMonth(null);

        if (rec == Recurrence.ANNUAL_DATE) {
            if (r.monthOfYear() == null || r.dayOfMonth() == null) {
                throw new BadRequestException("annual_date needs monthOfYear and dayOfMonth.");
            }
            try {
                YearMonth.of(2024, r.monthOfYear()).atDay(r.dayOfMonth()); // 2024 is a leap year, so 29 February is allowed
            } catch (DateTimeException ex) {
                throw new BadRequestException("monthOfYear and dayOfMonth do not make a real date.");
            }
            e.setMonthOfYear(r.monthOfYear());
            e.setDayOfMonth(r.dayOfMonth());
        } else if (rec == Recurrence.ANNUAL_NTH_WEEKDAY) {
            if (r.monthOfYear() == null || r.weekday() == null || r.weekOfMonth() == null) {
                throw new BadRequestException("annual_nth_weekday needs monthOfYear, weekday and weekOfMonth.");
            }
            if (r.monthOfYear() < 1 || r.monthOfYear() > 12) {
                throw new BadRequestException("monthOfYear must be 1 to 12.");
            }
            if (r.weekOfMonth() < 1 || r.weekOfMonth() > 5) {
                throw new BadRequestException("weekOfMonth must be 1 to 5.");
            }
            e.setMonthOfYear(r.monthOfYear());
            e.setWeekday(parseWeekday(r.weekday()));
            e.setWeekOfMonth(r.weekOfMonth());
        }
    }

    private static Recurrence parseRecurrence(String value) {
        for (Recurrence r : Recurrence.values()) {
            if (r.name().equalsIgnoreCase(value)) {
                return r;
            }
        }
        throw new BadRequestException("Unknown recurrence '" + value + "'. Use annual_date, annual_nth_weekday or one_time.");
    }

    private static DayOfWeek parseWeekday(String value) {
        try {
            return DayOfWeek.valueOf(value.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw new BadRequestException("Unknown weekday '" + value + "'. Use monday to sunday.");
        }
    }

    private static String blankToNull(String s) {
        return s == null || s.isBlank() ? null : s.trim();
    }

    private static EventDto toDto(AwarenessEvent e) {
        return EventDto.of(e, e.getEventDate(), null);
    }
}
