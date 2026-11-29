import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { DISASTERS } from '../data/disasters';
import { CONTENT } from '../data/disasterContent';
import { search } from '../data/searchIndex';
import { upcomingAwarenessDays } from '../utils/dates';

const go = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

describe('routes', () => {
  const fixed = ['/', '/explore', '/safety-guide', '/emergency-kit', '/learn-and-play', '/awareness-calendar', '/emergency-help', '/about', '/know-your-area', '/myth-vs-fact', '/family-plan', '/safety-pledge', '/search?q=water'];
  it.each(fixed)('renders %s with a heading', async (path) => {
    go(path);
    expect(await screen.findAllByRole('heading', { level: 1 })).not.toHaveLength(0);
    expect(screen.getAllByRole('navigation').length).toBeGreaterThan(0);
  });

  it.each(DISASTERS.map((d) => d.slug))('renders the full guide for %s (sections A to I)', async (slug) => {
    go(`/explore/${slug}`);
    const h1 = await screen.findByRole('heading', { level: 1 });
    expect(h1.textContent).toBe(DISASTERS.find((d) => d.slug === slug).name);
    ['Understanding the disaster', 'Warning signs', 'Before the disaster', 'During the disaster', 'After the disaster', 'Things you should NEVER do', 'Test your knowledge', 'Related disaster guides'].forEach((t) =>
      expect(screen.getByRole('heading', { name: new RegExp(t, 'i') })).toBeTruthy()
    );
  });

  it('shows the not-found page for an unknown disaster and route', async () => {
    go('/explore/not-a-disaster');
    expect(await screen.findByText(/could not find that page/i)).toBeTruthy();
  });
});

describe('explore', () => {
  it('filters by search and category, and shows an empty state', async () => {
    go('/explore');
    const user = userEvent.setup();
    expect((await screen.findAllByRole('listitem')).length).toBeGreaterThan(9);
    await user.type(screen.getByLabelText(/search disasters/i), 'tsunami');
    expect(screen.getByText(/1 guide shown/i)).toBeTruthy();
    await user.clear(screen.getByLabelText(/search disasters/i));
    await user.click(screen.getByRole('button', { name: 'Fire-related' }));
    expect(screen.getByText(/2 guides shown/i)).toBeTruthy();
    await user.type(screen.getByLabelText(/search disasters/i), 'zzzz');
    expect(screen.getByText(/no guides match/i)).toBeTruthy();
  });
});

describe('quiz', () => {
  it('scores a full attempt, explains answers and allows retry', async () => {
    go('/explore/floods');
    const user = userEvent.setup();
    const quiz = CONTENT.floods.quiz;
    await screen.findByText(/question 1 of/i);
    for (let i = 0; i < quiz.length; i += 1) {
      const q = quiz[i];
      await user.click(screen.getByRole('button', { name: q.options[q.answer] }));
      expect(screen.getByText('Correct!')).toBeTruthy();
      expect(screen.getByText(q.why)).toBeTruthy();
      await user.click(screen.getByRole('button', { name: i + 1 === quiz.length ? /see my result/i : /next question/i }));
    }
    expect(screen.getByText(`${quiz.length} / ${quiz.length}`)).toBeTruthy();
    expect(JSON.parse(window.localStorage.getItem('dr.best.disaster.floods'))).toBe(quiz.length);
    await user.click(screen.getByRole('button', { name: /try again/i }));
    expect(screen.getByText(/question 1 of/i)).toBeTruthy();
  });

  it('marks a wrong answer and reveals the safe one', async () => {
    go('/explore/floods');
    const user = userEvent.setup();
    const q = CONTENT.floods.quiz[0];
    await screen.findByText(/question 1 of/i);
    await user.click(screen.getByRole('button', { name: q.options[(q.answer + 1) % 4] }));
    expect(screen.getByText('Not quite.')).toBeTruthy();
    expect(screen.getByText(/the safe answer/i).textContent).toContain(q.options[q.answer]);
  });
});

describe('persistence', () => {
  it('emergency kit: ticking updates percentage, missing list and LocalStorage; reset clears', async () => {
    go('/emergency-kit');
    const user = userEvent.setup();
    await screen.findByText(/your kit is 0% ready/i);
    await user.click(screen.getByRole('checkbox', { name: /drinking water/i }));
    await user.click(screen.getByRole('checkbox', { name: /flashlight/i }));
    expect(screen.getByText(/your kit is 13% ready/i)).toBeTruthy();
    expect(JSON.parse(window.localStorage.getItem('dr.kit'))).toEqual(['water', 'flashlight']);
    const missing = screen.getByRole('heading', { name: /still missing/i }).parentElement;
    expect(within(missing).queryByText('Flashlight')).toBeNull();
    expect(within(missing).getByText('First aid kit')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /^reset$/i }));
    expect(screen.getByText(/your kit is 0% ready/i)).toBeTruthy();
  });

  it('disaster checklist saves progress', async () => {
    go('/explore/earthquakes');
    const user = userEvent.setup();
    await user.click(await screen.findByRole('checkbox', { name: /practised drop, cover and hold on/i }));
    expect(JSON.parse(window.localStorage.getItem('dr.checklist.earthquakes'))).toHaveLength(1);
  });

  it('safety pledge needs every promise, then shows the badge', async () => {
    go('/safety-pledge');
    const user = userEvent.setup();
    const btn = await screen.findByRole('button', { name: /take the pledge/i });
    expect(btn.disabled).toBe(true);
    for (const box of screen.getAllByRole('checkbox')) await user.click(box);
    await user.type(screen.getByLabelText(/your name/i), 'Asha');
    await user.click(btn);
    expect(await screen.findByText('Asha')).toBeTruthy();
    expect(JSON.parse(window.localStorage.getItem('dr.pledge')).name).toBe('Asha');
  });

  it('family plan stays on the device', async () => {
    go('/family-plan');
    const user = userEvent.setup();
    await user.type(await screen.findByLabelText(/meeting point near home/i), 'Park gate');
    expect(JSON.parse(window.localStorage.getItem('dr.familyplan')).meet1).toBe('Park gate');
  });
});

describe('search, calendar, area, home', () => {
  it('search finds guides, tips and kit items', () => {
    expect(search('lift').some((r) => r.type === 'Safety tips')).toBe(true);
    expect(search('flood').some((r) => r.to === '/explore/floods')).toBe(true);
    expect(search('whistle').some((r) => r.type === 'Emergency kit')).toBe(true);
    expect(search('qqqqq')).toHaveLength(0);
  });

  it('awareness days are computed correctly', () => {
    const list = upcomingAwarenessDays(new Date(2026, 10, 3));
    expect(list[0].id).toBe('tsunami');
    expect(list[0].daysAway).toBe(2);
    const fa = upcomingAwarenessDays(new Date(2026, 0, 1), 4).find((d) => d.id === 'first-aid');
    expect(fa.date.toDateString()).toBe('Sat Sep 12 2026'); // second Saturday of September 2026
    const iddrr = upcomingAwarenessDays(new Date(2026, 0, 1), 4).find((d) => d.id === 'iddrr');
    expect(iddrr.date.toDateString()).toBe('Tue Oct 13 2026');
  });

  it('calendar shows event details when a day is clicked', async () => {
    go('/awareness-calendar');
    const user = userEvent.setup();
    await screen.findByRole('heading', { level: 1, name: /awareness calendar/i });
    const dayBtns = screen.getAllByRole('button', { pressed: undefined }).filter((b) => /: /.test(b.getAttribute('aria-label') || ''));
    expect(dayBtns.length).toBeGreaterThan(0);
    await user.click(dayBtns[0]);
    expect(screen.getByText(/why it matters/i)).toBeTruthy();
    expect(screen.getByText(/try this/i)).toBeTruthy();
  });

  it('know your area shows state hazards and never claims live risk', async () => {
    go('/know-your-area');
    const user = userEvent.setup();
    await user.selectOptions(await screen.findByLabelText('State'), 'Tamil Nadu');
    expect(screen.getByText(/tsunami preparedness/i)).toBeTruthy();
    expect(screen.getByText(/not a risk-prediction tool/i)).toBeTruthy();
  });

  it('home scenario gives feedback and recovers', async () => {
    go('/');
    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: /run to the lift/i }));
    expect(screen.getByText('Not safe.')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /try again/i }));
    await user.click(screen.getByRole('button', { name: /drop, cover and hold on under a sturdy desk/i }));
    expect(screen.getByText('Safe choice!')).toBeTruthy();
  });

  it('mobile menu opens and lists all 8 items', async () => {
    go('/');
    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: /open menu/i }));
    const mobile = await screen.findByRole('navigation', { name: 'Mobile' });
    expect(within(mobile).getAllByRole('link')).toHaveLength(8);
  });
});
