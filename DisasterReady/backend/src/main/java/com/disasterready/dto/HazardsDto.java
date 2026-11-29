package com.disasterready.dto;

import java.util.List;

/** level is "state": district-level hazard data is not available yet, so the state's information is shown. */
public record HazardsDto(String state, String district, String level, List<String> hazards, String note,
                         List<String> guideSlugs, String disclaimer) {
}
