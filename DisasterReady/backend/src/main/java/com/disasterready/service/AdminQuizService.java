package com.disasterready.service;

import com.disasterready.dto.AdminQuestionDto;
import com.disasterready.dto.AdminQuizDto;
import com.disasterready.dto.OptionRequest;
import com.disasterready.dto.QuestionRequest;
import com.disasterready.dto.QuizMetaRequest;
import com.disasterready.dto.QuizRequest;
import com.disasterready.entity.Disaster;
import com.disasterready.entity.Question;
import com.disasterready.entity.Quiz;
import com.disasterready.entity.QuizCategory;
import com.disasterready.entity.QuizOption;
import com.disasterready.exception.BadRequestException;
import com.disasterready.exception.ResourceNotFoundException;
import com.disasterready.repository.DisasterRepository;
import com.disasterready.repository.QuestionRepository;
import com.disasterready.repository.QuizRepository;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Administrator actions on quizzes. Every question must have exactly one correct option. */
@Service
@Transactional
public class AdminQuizService {

    private final QuizRepository quizzes;
    private final QuestionRepository questions;
    private final DisasterRepository disasters;

    public AdminQuizService(QuizRepository quizzes, QuestionRepository questions, DisasterRepository disasters) {
        this.quizzes = quizzes;
        this.questions = questions;
        this.disasters = disasters;
    }

    @Transactional(readOnly = true)
    public AdminQuizDto get(Long id) {
        return AdminQuizDto.from(findQuiz(id));
    }

    public AdminQuizDto create(QuizRequest r) {
        Quiz quiz = new Quiz(r.title().trim(), blankToNull(r.description()), QuizCategory.parse(r.category()));
        quiz.setDisaster(disasterOrNull(r.disasterSlug()));
        for (QuestionRequest qr : r.questions()) {
            quiz.addQuestion(buildQuestion(qr));
        }
        return AdminQuizDto.from(quizzes.save(quiz));
    }

    public AdminQuizDto updateMeta(Long id, QuizMetaRequest r) {
        Quiz quiz = findQuiz(id);
        quiz.setTitle(r.title().trim());
        quiz.setDescription(blankToNull(r.description()));
        quiz.setCategory(QuizCategory.parse(r.category()));
        quiz.setDisaster(disasterOrNull(r.disasterSlug()));
        return AdminQuizDto.from(quizzes.save(quiz));
    }

    public void delete(Long id) {
        quizzes.delete(findQuiz(id));
    }

    public AdminQuestionDto addQuestion(Long quizId, QuestionRequest r) {
        Quiz quiz = findQuiz(quizId);
        Question q = buildQuestion(r);
        quiz.addQuestion(q);
        quizzes.save(quiz);
        quizzes.flush();
        return AdminQuestionDto.from(q);
    }

    public AdminQuestionDto updateQuestion(Long questionId, QuestionRequest r) {
        Question q = findQuestion(questionId);
        checkOptions(r);
        q.setQuestionText(r.questionText().trim());
        q.setExplanation(r.explanation().trim());
        q.getOptions().clear(); // old options are removed (orphanRemoval), new ones inserted
        for (OptionRequest o : r.options()) {
            q.addOption(new QuizOption(o.optionText().trim(), o.correct()));
        }
        return AdminQuestionDto.from(questions.saveAndFlush(q)); // flush so the new option ids exist in the response
    }

    public void deleteQuestion(Long questionId) {
        Question q = findQuestion(questionId);
        q.getQuiz().getQuestions().remove(q);
        questions.delete(q);
    }

    private Question buildQuestion(QuestionRequest r) {
        checkOptions(r);
        Question q = new Question(r.questionText().trim(), r.explanation().trim());
        for (OptionRequest o : r.options()) {
            q.addOption(new QuizOption(o.optionText().trim(), o.correct()));
        }
        return q;
    }

    private void checkOptions(QuestionRequest r) {
        long correct = r.options().stream().filter(OptionRequest::correct).count();
        if (correct != 1) {
            throw new BadRequestException("Each question must have exactly one correct option (found " + correct + ").");
        }
    }

    private Disaster disasterOrNull(String slug) {
        if (slug == null || slug.isBlank()) {
            return null;
        }
        return disasters.findBySlug(slug.trim().toLowerCase(Locale.ROOT))
                .orElseThrow(() -> new BadRequestException("Unknown disaster '" + slug + "'."));
    }

    private static String blankToNull(String s) {
        return s == null || s.isBlank() ? null : s.trim();
    }

    private Quiz findQuiz(Long id) {
        return quizzes.findById(id).orElseThrow(() -> new ResourceNotFoundException("Quiz " + id + " was not found."));
    }

    private Question findQuestion(Long id) {
        return questions.findById(id).orElseThrow(() -> new ResourceNotFoundException("Question " + id + " was not found."));
    }
}
