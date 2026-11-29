// Explicit .js extensions so Node (the seed generator) can import this file as well as Vite.
import { content1 } from './content1.js';
import { content2 } from './content2.js';

const C = { ...content1, ...content2 };
const pick = (slug, ...idx) => idx.map((i) => C[slug].quiz[i]);

/**
 * Category quizzes. Floods, Earthquakes, Cyclones and Heatwaves use their disaster quiz directly.
 * These three are extra: one brand-new General quiz, and two curated sets re-using existing questions.
 * `category` matches the backend QuizCategory.
 */
export const CATEGORY_QUIZZES = [
  {
    key: 'general', title: 'General disaster awareness', category: 'general',
    description: 'The basics that help in every kind of emergency.',
    questions: [
      { q: 'Where should you look for official warnings about heavy rain or a cyclone?', options: ['IMD, Sachet and your local authority', 'A forwarded message from a stranger', 'Rumours at the market', 'A post nobody can check'], answer: 0, why: 'Official sources such as IMD, Sachet and your local authority give reliable warnings. Unchecked messages can be wrong.' },
      { q: 'Which three stages should you prepare for in any emergency?', options: ['Before, during and after', 'Morning, noon and night', 'Win, lose and draw', 'Start, middle and finish'], answer: 0, why: 'Good preparation covers what to do before, during and after a disaster.' },
      { q: 'Which of these belongs in an emergency kit?', options: ['Drinking water, a torch and a first aid kit', 'A heavy television', 'Fireworks', 'A large mirror'], answer: 0, why: 'A kit holds light, useful basics such as water, a torch, a first aid kit, a radio and your documents.' },
      { q: 'Why should your family agree on a meeting point outside the home?', options: ['So everyone knows where to meet if you get separated', 'To play games there', 'To save money', 'It is not useful'], answer: 0, why: 'In an emergency, phones may not work. A known meeting point helps a family find each other.' },
      { q: 'In any emergency, what comes first?', options: ['Protect yourself and move away from danger', 'Take photos for social media', 'Go closer to look at the danger', 'Collect all your belongings'], answer: 0, why: 'Your safety comes first. You cannot help others if you are hurt.' },
      { q: 'How often should you check your emergency kit?', options: ['About every six months', 'Never', 'Only after a disaster', 'Once in ten years'], answer: 0, why: 'Food, medicines and batteries can run out or expire. Check and replace them regularly.' },
      { q: 'You see a fallen electric wire after a storm. What should you do?', options: ['Stay far away and tell the authorities', 'Touch it with a stick', 'Step over it carefully', 'Move it out of the way'], answer: 0, why: 'Assume every fallen wire is live. Never touch it or go near it.' },
      { q: 'During a real emergency, whose instructions should you follow?', options: ['Your local authorities and official instructions', 'Whoever shouts the loudest', 'Nobody', 'Only your own guess'], answer: 0, why: 'Authorities have the best information about the danger and the safest actions.' },
    ],
  },
  {
    key: 'fire-safety', title: 'Fire safety', category: 'fire_safety',
    description: 'Fires in buildings and forests: how to stay safe.',
    questions: [...C['building-fires'].quiz, ...pick('forest-fires', 0, 2)],
  },
  {
    key: 'other-disasters', title: 'Other disasters', category: 'other',
    description: 'Landslides, lightning, droughts and tsunamis.',
    questions: [...pick('landslides', 0, 2), ...pick('thunderstorms-lightning', 0, 1), ...pick('droughts', 1, 3), ...pick('tsunamis', 0, 2)],
  },
];
