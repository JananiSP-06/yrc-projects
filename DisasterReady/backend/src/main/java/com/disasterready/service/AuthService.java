package com.disasterready.service;

import com.disasterready.dto.AuthResponse;
import com.disasterready.dto.LoginRequest;
import com.disasterready.dto.RegisterRequest;
import com.disasterready.dto.UserDto;
import com.disasterready.entity.Role;
import com.disasterready.entity.User;
import com.disasterready.exception.DuplicateResourceException;
import com.disasterready.exception.InvalidCredentialsException;
import com.disasterready.exception.TooManyAttemptsException;
import com.disasterready.security.LoginAttemptLimiter;
import com.disasterready.repository.UserRepository;
import com.disasterready.security.JwtService;
import com.disasterready.util.Strings;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;
    private final LoginAttemptLimiter limiter;

    public AuthService(UserRepository users, PasswordEncoder encoder, JwtService jwt, LoginAttemptLimiter limiter) {
        this.users = users;
        this.encoder = encoder;
        this.jwt = jwt;
        this.limiter = limiter;
    }

    /** Public sign-up always creates an ordinary USER. Nobody can register themselves as an administrator. */
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String email = Strings.normalizeEmail(request.email());
        if (users.existsByEmail(email)) {
            throw new DuplicateResourceException("An account with that email already exists.");
        }
        User saved = users.save(new User(request.name().trim(), email, encoder.encode(request.password()), Role.USER));
        return toResponse(saved);
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        String email = Strings.normalizeEmail(request.email());
        if (limiter.isBlocked(email)) {
            throw new TooManyAttemptsException();
        }
        User user = users.findByEmail(email).orElse(null);
        if (user == null || !encoder.matches(request.password(), user.getPassword())) {
            limiter.recordFailure(email);
            throw new InvalidCredentialsException();
        }
        limiter.reset(email);
        return toResponse(user);
    }

    private AuthResponse toResponse(User user) {
        return new AuthResponse(jwt.generateToken(user), "Bearer", jwt.lifetimeSeconds(), UserDto.from(user));
    }
}
