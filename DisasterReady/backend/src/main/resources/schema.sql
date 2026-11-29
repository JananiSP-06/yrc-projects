-- DisasterReady database schema (MySQL 8+). Safe to run repeatedly: every table uses IF NOT EXISTS.
-- Spring runs this file on startup (spring.sql.init.mode=always).
-- The entities in com.disasterready.entity map to these tables. Set DDL_AUTO=validate to check that they match.

CREATE TABLE IF NOT EXISTS disasters (
    id               BIGINT       NOT NULL AUTO_INCREMENT,
    name             VARCHAR(120) NOT NULL,
    slug             VARCHAR(120) NOT NULL,
    description      TEXT         NOT NULL,
    category         VARCHAR(20)  NOT NULL,
    illustration_url VARCHAR(255) NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_disasters_name UNIQUE (name),
    CONSTRAINT uk_disasters_slug UNIQUE (slug),
    CONSTRAINT chk_disasters_category CHECK (category IN ('WATER', 'WEATHER', 'GEOLOGICAL', 'FIRE'))
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS disaster_sections (
    id            BIGINT       NOT NULL AUTO_INCREMENT,
    disaster_id   BIGINT       NOT NULL,
    section_type  VARCHAR(20)  NOT NULL,
    title         VARCHAR(200) NOT NULL,
    content       TEXT         NOT NULL,
    display_order INT          NOT NULL DEFAULT 0,
    PRIMARY KEY (id),
    CONSTRAINT fk_sections_disaster FOREIGN KEY (disaster_id) REFERENCES disasters (id) ON DELETE CASCADE,
    CONSTRAINT chk_sections_type CHECK (section_type IN ('KEY_MESSAGE', 'UNDERSTAND', 'WARNING_SIGNS', 'BEFORE', 'DURING', 'AFTER', 'NEVER', 'CHECKLIST', 'RELATED', 'EXTRA', 'SOURCES')),
    INDEX idx_sections_disaster_order (disaster_id, display_order)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS safety_tips (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    title       VARCHAR(200) NOT NULL,
    description TEXT         NOT NULL,
    disaster_id BIGINT       NULL,
    stage       VARCHAR(10)  NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_tips_disaster FOREIGN KEY (disaster_id) REFERENCES disasters (id) ON DELETE CASCADE,
    CONSTRAINT chk_tips_stage CHECK (stage IN ('BEFORE', 'DURING', 'AFTER')),
    INDEX idx_tips_stage (stage),
    INDEX idx_tips_disaster (disaster_id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quizzes (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    title       VARCHAR(200) NOT NULL,
    description VARCHAR(500) NULL,
    category    VARCHAR(20)  NOT NULL,
    disaster_id BIGINT       NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_quizzes_disaster FOREIGN KEY (disaster_id) REFERENCES disasters (id) ON DELETE SET NULL,
    CONSTRAINT chk_quizzes_category CHECK (category IN ('GENERAL', 'FLOODS', 'EARTHQUAKES', 'CYCLONES', 'HEATWAVES', 'FIRE_SAFETY', 'OTHER')),
    INDEX idx_quizzes_category (category)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS questions (
    id            BIGINT       NOT NULL AUTO_INCREMENT,
    quiz_id       BIGINT       NOT NULL,
    question_text VARCHAR(500) NOT NULL,
    explanation   TEXT         NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_questions_quiz FOREIGN KEY (quiz_id) REFERENCES quizzes (id) ON DELETE CASCADE,
    INDEX idx_questions_quiz (quiz_id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quiz_options (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    question_id BIGINT       NOT NULL,
    option_text VARCHAR(300) NOT NULL,
    is_correct  BOOLEAN      NOT NULL DEFAULT FALSE,
    PRIMARY KEY (id),
    CONSTRAINT fk_options_question FOREIGN KEY (question_id) REFERENCES questions (id) ON DELETE CASCADE,
    INDEX idx_options_question (question_id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS awareness_events (
    id                 BIGINT       NOT NULL AUTO_INCREMENT,
    title              VARCHAR(200) NOT NULL,
    event_date         DATE         NOT NULL,
    description        TEXT         NOT NULL,
    importance         TEXT         NULL,
    suggested_activity TEXT         NULL,
    image_url          VARCHAR(255) NULL,
    recurrence         VARCHAR(25)  NOT NULL DEFAULT 'ANNUAL_DATE',
    month_of_year      INT          NULL,
    day_of_month       INT          NULL,
    weekday            VARCHAR(10)  NULL,
    week_of_month      INT          NULL,
    PRIMARY KEY (id),
    CONSTRAINT chk_events_recurrence CHECK (recurrence IN ('ANNUAL_DATE', 'ANNUAL_NTH_WEEKDAY', 'ONE_TIME')),
    CONSTRAINT chk_events_month CHECK (month_of_year IS NULL OR month_of_year BETWEEN 1 AND 12),
    CONSTRAINT chk_events_day CHECK (day_of_month IS NULL OR day_of_month BETWEEN 1 AND 31),
    CONSTRAINT chk_events_week CHECK (week_of_month IS NULL OR week_of_month BETWEEN 1 AND 5),
    CONSTRAINT chk_events_weekday CHECK (weekday IS NULL OR weekday IN ('MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'))
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS emergency_resources (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    title       VARCHAR(200) NOT NULL,
    description VARCHAR(500) NOT NULL,
    website_url VARCHAR(500) NOT NULL,
    category    VARCHAR(25)  NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_resources_url UNIQUE (website_url),
    CONSTRAINT chk_resources_category CHECK (category IN ('ALERTS', 'WEATHER', 'DISASTER_MANAGEMENT', 'FIRST_AID', 'EVACUATION', 'EMERGENCY_SERVICE'))
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- "users" (not "user") because USER is a reserved word in SQL.
CREATE TABLE IF NOT EXISTS users (
    id         BIGINT       NOT NULL AUTO_INCREMENT,
    name       VARCHAR(80)  NOT NULL,
    email      VARCHAR(190) NOT NULL,
    password   VARCHAR(100) NOT NULL,
    role       VARCHAR(10)  NOT NULL DEFAULT 'USER',
    created_at DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    CONSTRAINT uk_users_email UNIQUE (email),
    CONSTRAINT chk_users_role CHECK (role IN ('USER', 'ADMIN'))
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quiz_attempts (
    id              BIGINT      NOT NULL AUTO_INCREMENT,
    user_id         BIGINT      NOT NULL,
    quiz_id         BIGINT      NOT NULL,
    score           INT         NOT NULL,
    total_questions INT         NOT NULL,
    completed_at    DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    CONSTRAINT fk_attempts_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_attempts_quiz FOREIGN KEY (quiz_id) REFERENCES quizzes (id) ON DELETE CASCADE,
    CONSTRAINT chk_attempts_score CHECK (score >= 0 AND total_questions >= 0 AND score <= total_questions),
    INDEX idx_attempts_user (user_id, completed_at)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS user_achievements (
    id               BIGINT       NOT NULL AUTO_INCREMENT,
    user_id          BIGINT       NOT NULL,
    achievement_name VARCHAR(100) NOT NULL,
    achieved_at      DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    CONSTRAINT fk_achievements_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT uk_achievements_user_name UNIQUE (user_id, achievement_name)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- Remembers which seed versions have already been loaded, so data.sql never re-inserts content
-- (and never brings back rows an administrator deleted).
CREATE TABLE IF NOT EXISTS seed_history (
    name       VARCHAR(100) NOT NULL,
    applied_at DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (name)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;
