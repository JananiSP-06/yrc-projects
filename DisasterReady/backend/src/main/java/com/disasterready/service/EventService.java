package com.disasterready.service;

import com.disasterready.dto.EventDto;
import com.disasterready.entity.AwarenessEvent;
import com.disasterready.exception.BadRequestException;
import com.disasterready.repository.AwarenessEventRepository;
import com.disasterready.util.Occurrences;
import com.disasterready.util.TimeZones;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class EventService {

    private final AwarenessEventRepository events;

    public EventService(AwarenessEventRepository events) {
        this.events = events;
    }

    /** Every event that happens in the given year (default: this year in India), soonest first. */
    public List<EventDto> list(Integer year) {
        int y = year == null ? LocalDate.now(TimeZones.INDIA).getYear() : year;
        if (y < 2000 || y > 2100) {
            throw new BadRequestException("year must be between 2000 and 2100.");
        }
        List<EventDto> out = new ArrayList<>();
        for (AwarenessEvent e : events.findAll()) {
            LocalDate date = Occurrences.inYear(e.getRecurrence(), e.getEventDate(), e.getMonthOfYear(), e.getDayOfMonth(),
                    e.getWeekday(), e.getWeekOfMonth(), y);
            if (date != null) {
                out.add(EventDto.of(e, date, null));
            }
        }
        out.sort(Comparator.comparing(EventDto::date));
        return out;
    }

    /** The next occurrence of each event, from today (India), soonest first. */
    public List<EventDto> upcoming(int limit) {
        return upcoming(limit, LocalDate.now(TimeZones.INDIA));
    }

    List<EventDto> upcoming(int limit, LocalDate today) {
        int max = Math.max(1, Math.min(limit, 20));
        List<EventDto> out = new ArrayList<>();
        for (AwarenessEvent e : events.findAll()) {
            LocalDate date = Occurrences.nextOnOrAfter(e.getRecurrence(), e.getEventDate(), e.getMonthOfYear(),
                    e.getDayOfMonth(), e.getWeekday(), e.getWeekOfMonth(), today);
            if (date != null) {
                out.add(EventDto.of(e, date, ChronoUnit.DAYS.between(today, date)));
            }
        }
        out.sort(Comparator.comparing(EventDto::date));
        return out.stream().limit(max).toList();
    }
}
