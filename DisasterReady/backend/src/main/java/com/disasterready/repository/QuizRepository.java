package com.disasterready.repository;

import com.disasterready.entity.Quiz;
import com.disasterready.entity.QuizCategory;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuizRepository extends JpaRepository<Quiz, Long> {
    List<Quiz> findByCategory(QuizCategory category);
}
