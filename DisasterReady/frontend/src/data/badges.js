/** Levels and badges for Disaster Champion. Names match the backend's achievement catalog. */
export const LEVELS = [
  { name: 'Safety Beginner', min: 1, blurb: 'You have started learning. Keep going!' },
  { name: 'Preparedness Explorer', min: 50, blurb: 'You know the basics and are exploring more.' },
  { name: 'Emergency Expert', min: 120, blurb: 'You can handle many emergencies. Well done!' },
  { name: 'Disaster Champion', min: 200, blurb: 'You are a true safety champion. Share what you know!' },
];

export const BADGES = [
  { id: 'quiz-starter', name: 'Quiz Starter', how: 'Score on any quiz.', tone: 'ocean' },
  { id: 'perfect-score', name: 'Perfect Score', how: 'Get every question right in a quiz.', tone: 'sun' },
  { id: 'quiz-explorer', name: 'Quiz Explorer', how: 'Score 80% or more in 5 different quizzes.', tone: 'leaf' },
  { id: 'quiz-champion', name: 'Quiz Champion', how: 'Score 80% or more in every quiz.', tone: 'rose' },
  { id: 'scenario-star', name: 'Scenario Star', how: 'Find the safe choice in all What Would You Do? scenarios.', tone: 'coral' },
  { id: 'sharp-eyes', name: 'Sharp Eyes', how: 'Get a perfect round of Safe or Unsafe?', tone: 'sun' },
  { id: 'pathfinder', name: 'Pathfinder', how: 'Find the safe route in every Escape Challenge.', tone: 'ocean' },
  { id: 'kit-complete', name: 'Kit Complete', how: 'Tick every item in your Emergency Kit.', tone: 'coral' },
  { id: 'pledge-taken', name: 'Pledge Taken', how: 'Take the Safety Pledge.', tone: 'leaf' },
];
