package com.disasterready.controller;

import com.disasterready.dto.DistrictsDto;
import com.disasterready.dto.HazardsDto;
import com.disasterready.dto.LocationStateDto;
import com.disasterready.service.LocationService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/locations")
public class LocationController {

    private final LocationService locations;

    public LocationController(LocationService locations) {
        this.locations = locations;
    }

    @GetMapping("/states")
    public List<LocationStateDto> states() {
        return locations.states();
    }

    @GetMapping("/districts/{state}")
    public DistrictsDto districts(@PathVariable String state) {
        return locations.districts(state);
    }

    @GetMapping("/{state}/{district}/hazards")
    public HazardsDto hazards(@PathVariable String state, @PathVariable String district) {
        return locations.hazards(state, district);
    }
}
