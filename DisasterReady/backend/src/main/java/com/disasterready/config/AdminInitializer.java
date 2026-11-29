package com.disasterready.config;

import com.disasterready.entity.Role;
import com.disasterready.entity.User;
import com.disasterready.repository.UserRepository;
import com.disasterready.util.Strings;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Creates the first administrator from ADMIN_EMAIL and ADMIN_PASSWORD, if both are set and the account does not exist.
 * The password comes from the environment, never from source code or SQL files.
 */
@Component
public class AdminInitializer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminInitializer.class);

    private final AppProperties props;
    private final UserRepository users;
    private final PasswordEncoder encoder;

    public AdminInitializer(AppProperties props, UserRepository users, PasswordEncoder encoder) {
        this.props = props;
        this.users = users;
        this.encoder = encoder;
    }

    @Override
    public void run(ApplicationArguments args) {
        String email = Strings.normalizeEmail(props.admin().email());
        String password = props.admin().password();
        if (email == null || email.isBlank() || password == null || password.isBlank()) {
            log.info("No ADMIN_EMAIL / ADMIN_PASSWORD set: skipping administrator creation.");
            return;
        }
        if (password.length() < 8) {
            log.warn("ADMIN_PASSWORD is shorter than 8 characters: administrator not created.");
            return;
        }
        if (users.existsByEmail(email)) {
            return;
        }
        String name = props.admin().name() == null || props.admin().name().isBlank() ? "Administrator" : props.admin().name();
        users.save(new User(name, email, encoder.encode(password), Role.ADMIN));
        log.info("Created administrator account {}", email);
    }
}
