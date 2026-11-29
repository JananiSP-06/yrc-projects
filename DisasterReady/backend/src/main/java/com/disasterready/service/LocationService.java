package com.disasterready.service;

import com.disasterready.dto.DistrictsDto;
import com.disasterready.dto.HazardsDto;
import com.disasterready.dto.LocationStateDto;
import com.disasterready.exception.ResourceNotFoundException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

/**
 * Regional awareness data (seed/locations.json). It only holds states where the project has information,
 * and only at state level. It never claims a place is "currently at risk": that would need verified live data.
 */
@Service
public class LocationService {

    static final String DISCLAIMER = "Educational information only. This is not a risk assessment and not a live warning. "
            + "For real alerts use IMD, Sachet and your local authority.";

    private final List<LocationStateDto> states;

    public LocationService(ObjectMapper mapper) {
        try (InputStream in = new ClassPathResource("seed/locations.json").getInputStream()) {
            this.states = List.copyOf(mapper.readValue(in, new TypeReference<List<LocationStateDto>>() { }));
        } catch (IOException e) {
            throw new IllegalStateException("Could not read seed/locations.json", e);
        }
    }

    public List<LocationStateDto> states() {
        return states;
    }

    public DistrictsDto districts(String state) {
        LocationStateDto s = find(state);
        if (s.districts().isEmpty()) {
            return new DistrictsDto(s.state(), List.of(), false,
                    "District names are not available for this state yet. State-level information is shown instead.");
        }
        return new DistrictsDto(s.state(), s.districts(), true,
                "District names follow common published lists; confirm with your State Government. "
                        + "Hazard information is shown at state level, not per district.");
    }

    public HazardsDto hazards(String state, String district) {
        LocationStateDto s = find(state);
        String wanted = district.trim();
        String match = wanted;
        if (!s.districts().isEmpty()) {
            match = s.districts().stream().filter(d -> d.equalsIgnoreCase(wanted)).findFirst()
                    .orElseThrow(() -> new ResourceNotFoundException("'" + wanted + "' is not in the district list for " + s.state() + "."));
        }
        return new HazardsDto(s.state(), match, "state", s.hazards(), s.note(), s.guideSlugs(), DISCLAIMER);
    }

    private LocationStateDto find(String state) {
        return states.stream().filter(s -> s.state().equalsIgnoreCase(state.trim())).findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("No regional information for '" + state + "' yet."));
    }
}
