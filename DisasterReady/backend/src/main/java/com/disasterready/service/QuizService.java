package com.disasterready.service;

import com.disasterready.dto.AnswerRequest;
import com.disasterready.dto.CheckRequest;
import com.disasterready.dto.CheckResultDto;
import com.disasterready.dto.QuestionResultDto;
import com.disasterready.dto.QuizDto;
import com.disasterready.dto.QuizResultDto;
import com.disasterready.dto.QuizSummaryDto;
import com.disasterready.dto.SubmitRequest;
import com.disasterready.entity.Question;
import com.disasterready.entity.Quiz;
import com.disasterready.entity.QuizAttempt;
import com.disasterready.entity.QuizCategory;
import com.disasterready.entity.QuizOption;
import com.disasterready.entity.User;
import com.disasterready.exception.BadRequestException;
import com.disasterready.exception.ResourceNotFoundException;
import com.disasterready.repository.QuizAttemptRepository;
import com.disasterready.repository.QuizRepository;
import com.disasterready.repository.UserRepository;
import com.disasterready.util.Scoring;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class QuizService {

    private final QuizRepository quizzes;
    private final QuizAttemptRepository attempts;
    private final UserRepository users;
    private final AchievementService achievements;

    public QuizService(QuizRepository quizzes, QuizAttemptRepository attempts, UserRepository users,
                       AchievementService achievements) {
        this.quizzes = quizzes;
        this.attempts = attempts;
        this.users = users;
        this.achievements = achievements;
    }

    @Transactional(readOnly = true)
    public List<QuizSummaryDto> list(String category, String disasterSlug) {
        QuizCategory wanted = (category == null || category.isBlank()) ? null : QuizCategory.parse(category);
        String slug = (disasterSlug == null || disasterSlug.isBlank()) ? null : disasterSlug.trim().toLowerCase(Locale.ROOT);
        return quizzes.findAll(Sort.by("id")).stream()
                .filter(q -> wanted == null || q.getCategory() == wanted)
                .filter(q -> slug == null || (q.getDisaster() != null && slug.equals(q.getDisaster().getSlug())))
                .map(QuizSummaryDto::from)
                .toList();
    }

    /** The quiz WITHOUT correct answers or explanations. */
    @Transactional(readOnly = true)
    public QuizDto get(Long id) {
        return QuizDto.from(find(id));
    }

    /**
     * Marks a quiz. Unanswered questions count as wrong. If {@code email} is not null, the attempt is saved to that
     * person's history. The correct answers are revealed here, and only here.
     */
    @Transactional
    public QuizResultDto submit(Long quizId, SubmitRequest request, String email) {
        Quiz quiz = find(quizId);
        Map<Long, Question> byId = new HashMap<>();
        for (Question q : quiz.getQuestions()) {
            byId.put(q.getId(), q);
        }

        Map<Long, Long> chosen = new HashMap<>();
        for (AnswerRequest a : request.answers()) {
            Question q = byId.get(a.questionId());
            if (q == null) {
                throw new BadRequestException("Question " + a.questionId() + " is not part of this quiz.");
            }
            if (chosen.containsKey(a.questionId())) {
                throw new BadRequestException("Question " + a.questionId() + " was answered more than once.");
            }
            if (a.optionId() != null && q.getOptions().stream().noneMatch(o -> o.getId().equals(a.optionId()))) {
                throw new BadRequestException("Option " + a.optionId() + " does not belong to question " + a.questionId() + ".");
            }
            chosen.put(a.questionId(), a.optionId());
        }

        Map<Long, Long> correct = new HashMap<>();
        List<QuestionResultDto> results = new ArrayList<>();
        for (Question q : quiz.getQuestions()) {
            Long correctId = q.getOptions().stream().filter(QuizOption::isCorrect).map(QuizOption::getId).findFirst().orElse(null);
            correct.put(q.getId(), correctId);
        }
        int score = Scoring.countCorrect(correct, chosen);
        for (Question q : quiz.getQuestions()) {
            Long picked = chosen.get(q.getId());
            Long right = correct.get(q.getId());
            results.add(new QuestionResultDto(q.getId(), picked, right, picked != null && picked.equals(right), q.getExplanation()));
        }

        int total = quiz.getQuestions().size();
        boolean saved = false;
        List<String> newAchievements = new ArrayList<>();
        if (email != null) {
            Optional<User> user = users.findByEmail(email);
            if (user.isPresent()) {
                attempts.saveAndFlush(new QuizAttempt(user.get(), quiz, score, total));
                newAchievements = achievements.awardAfterQuiz(user.get(), score, total);
                saved = true;
            }
        }
        return new QuizResultDto(quiz.getId(), score, total, Scoring.percentage(score, total), results, saved, newAchievements);
    }

    /**
     * Instant feedback for ONE answered question. The correct option and the explanation are only returned after the
     * learner has picked an option for that question, never in the quiz itself.
     */
    @Transactional(readOnly = true)
    public CheckResultDto check(Long quizId, CheckRequest request) {
        Quiz quiz = find(quizId);
        Question q = quiz.getQuestions().stream().filter(x -> x.getId().equals(request.questionId())).findFirst()
                .orElseThrow(() -> new BadRequestException("Question " + request.questionId() + " is not part of this quiz."));
        if (q.getOptions().stream().noneMatch(o -> o.getId().equals(request.optionId()))) {
            throw new BadRequestException("Option " + request.optionId() + " does not belong to question " + request.questionId() + ".");
        }
        Long right = q.getOptions().stream().filter(QuizOption::isCorrect).map(QuizOption::getId).findFirst().orElse(null);
        return new CheckResultDto(q.getId(), request.optionId(), right, request.optionId().equals(right), q.getExplanation());
    }

    private Quiz find(Long id) {
        return quizzes.findById(id).orElseThrow(() -> new ResourceNotFoundException("Quiz " + id + " was not found."));
    }
}
