package com.disasterready.dto;

import java.util.List;

public record DistrictsDto(String state, List<String> districts, boolean available, String message) {
}
