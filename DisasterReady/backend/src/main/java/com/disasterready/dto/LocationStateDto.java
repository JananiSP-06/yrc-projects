package com.disasterready.dto;

import java.util.List;

/**
 * Regional awareness for one state. Educational only: not a risk assessment and never a live warning.
 * districts is only a picker list (district hazard data is not available); it may be empty.
 */
public record LocationStateDto(String state, List<String> hazards, String note, List<String> guideSlugs, List<String> districts) {
    public LocationStateDto {
        districts = districts == null ? List.of() : List.copyOf(districts);
    }
}
