package com.disasterready.controller;

import com.disasterready.dto.DisasterDetailDto;
import com.disasterready.dto.DisasterDto;
import com.disasterready.service.DisasterService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/disasters")
public class DisasterController {

    private final DisasterService disasters;

    public DisasterController(DisasterService disasters) {
        this.disasters = disasters;
    }

    @GetMapping
    public List<DisasterDto> list(@RequestParam(required = false) String category,
                                  @RequestParam(required = false) String search) {
        return disasters.list(category, search);
    }

    @GetMapping("/{id}")
    public DisasterDetailDto byId(@PathVariable Long id) {
        return disasters.getById(id);
    }

    @GetMapping("/slug/{slug}")
    public DisasterDetailDto bySlug(@PathVariable String slug) {
        return disasters.getBySlug(slug);
    }
}
