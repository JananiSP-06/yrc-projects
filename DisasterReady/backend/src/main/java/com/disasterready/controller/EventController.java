package com.disasterready.controller;

import com.disasterready.dto.EventDto;
import com.disasterready.service.EventService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/events")
public class EventController {

    private final EventService events;

    public EventController(EventService events) {
        this.events = events;
    }

    @GetMapping
    public List<EventDto> list(@RequestParam(required = false) Integer year) {
        return events.list(year);
    }

    @GetMapping("/upcoming")
    public List<EventDto> upcoming(@RequestParam(defaultValue = "4") int limit) {
        return events.upcoming(limit);
    }
}
