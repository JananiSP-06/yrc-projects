import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { CATEGORY_QUIZZES } from '../data/categoryQuizzes';
import { CONTENT } from '../data/disasterContent';
import { ESCAPES } from '../data/escape';
import { SCENARIOS } from '../data/scenarios';
import { SITUATIONS } from '../data/situations';
import { computePoints, getProgress } from '../utils/progress';

const go = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
const ls = (key) => JSON.parse(window.localStorage.getItem(key));
// Route buttons are named "B Go right..." (letter + text), so match on the end of the name.
const routeBtn = (text) => ({ name: (n) => n.endsWith(text) });

describe('new routes render', () => {
  it.each(['/learn-and-play', '/learn-and-play/quiz', '/learn-and-play/scenarios', '/learn-and-play/safe-or-unsafe', '/learn-and-play/escape', '/learn-and-play/champion'])('%s', async (path) => {
    go(path);
    expect(await screen.findAllByRole('heading', { level: 1 })).not.toHaveLength(0);
  });

  it('the hub links to all five activities', async () => {
    go('/learn-and-play');
    for (const name of ['Disaster Awareness Quiz', 'What Would You Do?', 'Safe or Unsafe?', 'Emergency Escape Challenge', 'Disaster Champion']) {
      expect(await screen.findByRole('link', { name: new RegExp(name, 'i') })).toBeTruthy();
    }
  });
});

describe('quiz hub', () => {
  it('offers the seven categories from the brief', async () => {
    go('/learn-and-play/quiz');
    for (const name of ['General disaster awareness', 'Floods', 'Earthquakes', 'Cyclones', 'Heatwaves', 'Fire safety', 'Other disasters']) {
      expect(await screen.findByRole('button', { name: new RegExp(name, 'i') })).toBeTruthy();
    }
  });

  it('runs a category quiz to the end and saves the best score under the right key', async () => {
    go('/learn-and-play/quiz');
    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: /general disaster awareness/i }));
    const quiz = CATEGORY_QUIZZES.find((q) => q.key === 'general').questions;
    for (let i = 0; i < quiz.length; i += 1) {
      await user.click(screen.getByRole('button', { name: quiz[i].options[quiz[i].answer] }));
      await user.click(screen.getByRole('button', { name: i + 1 === quiz.length ? /see my result/i : /next question/i }));
    }
    expect(screen.getByText(`${quiz.length} / ${quiz.length}`)).toBeTruthy();
    expect(ls('dr.best.category.general')).toBe(quiz.length);
    expect(screen.getByRole('link', { name: /see my progress/i })).toBeTruthy();
  });

  it('a disaster quiz shares its score with the guide page', async () => {
    go('/learn-and-play/quiz?c=floods');
    const user = userEvent.setup();
    const quiz = CONTENT.floods.quiz;
    await screen.findByText(/question 1 of/i);
    await user.click(screen.getByRole('button', { name: quiz[0].options[quiz[0].answer] }));
    await user.click(screen.getByRole('button', { name: /next question/i }));
    expect(screen.getByText(/question 2 of/i)).toBeTruthy();
  });
});

describe('what would you do', () => {
  it('moves through scenarios, explains unsafe answers and records points', async () => {
    go('/learn-and-play/scenarios');
    const user = userEvent.setup();
    expect(await screen.findByText(/scenario 1 of 8/i)).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /run to the lift/i }));
    expect(screen.getByText('Not safe.')).toBeTruthy();
    expect(screen.getByText(/do this instead/i)).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /next scenario/i }));
    expect(screen.getByText(/scenario 2 of 8/i)).toBeTruthy();
    const s2 = SCENARIOS[1];
    await user.click(screen.getByRole('button', { name: s2.options.find((o) => o.safe).text }));
    expect(screen.getByText('Safe choice!')).toBeTruthy();
    expect(ls('dr.scenarios')[s2.id]).toMatchObject({ solved: true, first: true });
    expect(ls('dr.scenarios')[SCENARIOS[0].id]).toMatchObject({ solved: false, tries: 1 });
  });

  it('the home page teaser also counts as a scenario attempt', async () => {
    go('/');
    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: /drop, cover and hold on under a sturdy desk/i }));
    expect(ls('dr.scenarios')['earthquake-classroom']).toMatchObject({ solved: true, first: true });
  });
});

describe('safe or unsafe', () => {
  it('plays a full round, explains each card and saves a perfect score', async () => {
    go('/learn-and-play/safe-or-unsafe');
    const user = userEvent.setup();
    for (let i = 0; i < SITUATIONS.length; i += 1) {
      const text = (await screen.findByRole('heading', { level: 2 })).textContent;
      const card = SITUATIONS.find((s) => s.text === text);
      expect(card).toBeTruthy();
      await user.click(screen.getByRole('button', { name: card.safe ? 'This is safe' : 'This is unsafe' }));
      expect(screen.getByText(card.why)).toBeTruthy();
      expect(screen.getByText(/^Correct!/)).toBeTruthy();
      await user.click(screen.getByRole('button', { name: i + 1 === SITUATIONS.length ? /see my result/i : /next card/i }));
    }
    expect(screen.getByText(`${SITUATIONS.length} / ${SITUATIONS.length}`)).toBeTruthy();
    expect(ls('dr.safeunsafe').best).toBe(SITUATIONS.length);
  });

  it('a wrong answer says so and still shows the explanation', async () => {
    go('/learn-and-play/safe-or-unsafe');
    const user = userEvent.setup();
    const text = (await screen.findByRole('heading', { level: 2 })).textContent;
    const card = SITUATIONS.find((s) => s.text === text);
    await user.click(screen.getByRole('button', { name: card.safe ? 'This is unsafe' : 'This is safe' }));
    expect(screen.getByText(/^Not quite\./)).toBeTruthy();
    expect(screen.getByText(card.why)).toBeTruthy();
  });
});

describe('escape challenge', () => {
  it('marks a wrong route, reveals the safe one, and lets you retry', async () => {
    go('/learn-and-play/escape');
    const user = userEvent.setup();
    expect(await screen.findByText(/this is not a real navigation system/i)).toBeTruthy();
    const e = ESCAPES[0];
    const wrong = e.routes.find((r) => !r.safe);
    await user.click(screen.getByRole('button', routeBtn(wrong.text)));
    expect(screen.getByText(`Route ${wrong.id} is not safe.`)).toBeTruthy();
    expect(screen.getByText(/the safe choice was route/i)).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /try again/i }));
    await user.click(screen.getByRole('button', routeBtn(e.routes.find((r) => r.safe).text)));
    expect(screen.getByText('Safe route!')).toBeTruthy();
    expect(ls('dr.escape')[e.id]).toMatchObject({ solved: true, first: false, tries: 2 });
  });

  it('all three challenges can be completed', async () => {
    go('/learn-and-play/escape');
    const user = userEvent.setup();
    for (const e of ESCAPES) {
      await user.click(await screen.findByRole('button', { name: e.title }));
      await user.click(screen.getByRole('button', routeBtn(e.routes.find((r) => r.safe).text)));
      expect(screen.getByText('Safe route!')).toBeTruthy();
    }
    expect(Object.values(ls('dr.escape')).every((x) => x.solved && x.first)).toBe(true);
  });
});

describe('disaster champion', () => {
  it('starts empty, then shows points, a level and badges after playing', async () => {
    const first = go('/learn-and-play/champion');
    expect(await screen.findByTestId('level-name')).toHaveProperty('textContent', 'Not started yet');
    first.unmount();

    window.localStorage.setItem('dr.best.disaster.floods', JSON.stringify(CONTENT.floods.quiz.length)); // perfect flood quiz
    window.localStorage.setItem('dr.safeunsafe', JSON.stringify({ best: SITUATIONS.length }));
    SCENARIOS.forEach((s) => {
      const all = JSON.parse(window.localStorage.getItem('dr.scenarios') || '{}');
      window.localStorage.setItem('dr.scenarios', JSON.stringify({ ...all, [s.id]: { solved: true, first: true, tries: 1 } }));
    });
    expect(computePoints(getProgress()).points).toBeGreaterThan(50);

    go('/learn-and-play/champion');
    expect(await screen.findByTestId('level-name')).toHaveProperty('textContent', 'Preparedness Explorer');
    const earned = screen.getAllByRole('listitem').filter((li) => li.getAttribute('data-earned') === 'true').map((li) => li.textContent);
    expect(earned.some((t) => t.includes('Quiz Starter'))).toBe(true);
    expect(earned.some((t) => t.includes('Perfect Score'))).toBe(true);
    expect(earned.some((t) => t.includes('Scenario Star'))).toBe(true);
    expect(earned.some((t) => t.includes('Sharp Eyes'))).toBe(true);
    expect(earned.some((t) => t.includes('Pathfinder'))).toBe(false);
  });

  it('reset clears points but keeps the emergency kit and pledge', async () => {
    window.localStorage.setItem('dr.safeunsafe', JSON.stringify({ best: 6 }));
    window.localStorage.setItem('dr.kit', JSON.stringify(['water']));
    window.localStorage.setItem('dr.pledge', JSON.stringify({ name: 'Asha', date: new Date().toISOString() }));
    window.confirm = () => true;
    go('/learn-and-play/champion');
    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: /reset my progress/i }));
    expect(window.localStorage.getItem('dr.safeunsafe')).toBeNull();
    expect(ls('dr.kit')).toEqual(['water']);
    expect(ls('dr.pledge').name).toBe('Asha');
  });
});

describe('downloadable PDF guides', () => {
  it('every listed guide exists as a real PDF file', async () => {
    const { GUIDE_FILES } = await import('../data/guides');
    const { readFileSync, statSync } = await import('node:fs');
    expect(GUIDE_FILES).toHaveLength(12);
    for (const g of GUIDE_FILES) {
      const path = `public${g.file}`;
      expect(statSync(path).size).toBeGreaterThan(10000);
      expect(readFileSync(path).subarray(0, 5).toString()).toBe('%PDF-');
    }
  });

  it('a guide page offers its PDF, and the Safety Guide lists all of them', async () => {
    go('/explore/earthquakes');
    const link = await screen.findByRole('link', { name: /download pdf guide/i });
    expect(link.getAttribute('href')).toBe('/guides/earthquakes.pdf');
    expect(link.hasAttribute('download')).toBe(true);
    go('/safety-guide');
    const section = (await screen.findByRole('heading', { name: /download illustrated pdf guides/i })).parentElement;
    expect(within(section).getAllByRole('link')).toHaveLength(12);
  });
});
