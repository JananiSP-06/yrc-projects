package com.disasterready.dto;

import com.disasterready.entity.User;
import java.time.Instant;

/** Safe view of a user. Never contains the password hash. */
public record UserDto(Long id, String name, String email, String role, Instant createdAt) {

    public static UserDto from(User user) {
        return new UserDto(user.getId(), user.getName(), user.getEmail(), user.getRole().name(), user.getCreatedAt());
    }
}
