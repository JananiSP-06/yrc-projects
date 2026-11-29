package com.disasterready.controller;

import com.disasterready.dto.AdminQuestionDto;
import com.disasterready.dto.AdminQuizDto;
import com.disasterready.dto.QuestionRequest;
import com.disasterready.dto.QuizMetaRequest;
import com.disasterready.dto.QuizRequest;
import com.disasterready.service.AdminQuizService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** The administrator view of quizzes. It DOES show which option is correct. */
@RestController
@RequestMapping("/api/admin")
public class AdminQuizController {

    private final AdminQuizService admin;

    public AdminQuizController(AdminQuizService admin) {
        this.admin = admin;
    }

    @GetMapping("/quizzes/{id}")
    public AdminQuizDto get(@PathVariable Long id) {
        return admin.get(id);
    }

    @PostMapping("/quizzes")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminQuizDto create(@Valid @RequestBody QuizRequest request) {
        return admin.create(request);
    }

    @PutMapping("/quizzes/{id}")
    public AdminQuizDto updateMeta(@PathVariable Long id, @Valid @RequestBody QuizMetaRequest request) {
        return admin.updateMeta(id, request);
    }

    @DeleteMapping("/quizzes/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        admin.delete(id);
    }

    @PostMapping("/quizzes/{id}/questions")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminQuestionDto addQuestion(@PathVariable Long id, @Valid @RequestBody QuestionRequest request) {
        return admin.addQuestion(id, request);
    }

    @PutMapping("/questions/{questionId}")
    public AdminQuestionDto updateQuestion(@PathVariable Long questionId, @Valid @RequestBody QuestionRequest request) {
        return admin.updateQuestion(questionId, request);
    }

    @DeleteMapping("/questions/{questionId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteQuestion(@PathVariable Long questionId) {
        admin.deleteQuestion(questionId);
    }
}
