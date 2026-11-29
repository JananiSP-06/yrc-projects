import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import api from '../services/api';
import { guideFromApi } from '../services/content';
import { CONTENT } from '../data/disasterContent';

/** A tiny fake server: routes are 'METHOD /path' (without the base URL). Anything else answers 404. */
function fakeServer(routes, log = []) {
  api.defaults.adapter = async (config) => {
    const url = config.url.split('?')[0];
    const key = `${config.method.toUpperCase()} ${url}`;
    const body = config.data ? JSON.parse(config.data) : undefined;
    log.push({ key, body, auth: config.headers?.Authorization, params: config.params });
    const route = routes[key] ?? Object.entries(routes).find(([k]) => k.endsWith('*') && key.startsWith(k.slice(0, -1)))?.[1];
    if (route === undefined) {
      throw Object.assign(new Error('404'), { config, response: { status: 404, data: { message: 'Not found.' } } });
    }
    const out = typeof route === 'function' ? route(body, config) : route;
    if (out?.__status) throw Object.assign(new Error('x'), { config, response: { status: out.__status, data: out.data } });
    return { data: out, status: 200, statusText: 'OK', headers: {}, config };
  };
  return log;
}
const fail = (status, data) => ({ __status: status, data });
const go = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

const DISASTER_LIST = [
  { id: 1, name: 'Floods', slug: 'floods', description: 'Server says: water everywhere.', category: 'water', illustrationUrl: 'svg:floods' },
  { id: 99, name: 'Storm Surges', slug: 'storm-surges', description: 'Added by an administrator.', category: 'water', illustrationUrl: 'svg:floods' },
];

describe('guideFromApi', () => {
  it('turns API sections into the guide shape, with safe defaults for missing sections', () => {
    const g = guideFromApi({
      id: 1, name: 'Floods', slug: 'floods', description: 'd', category: 'water', illustrationUrl: 'svg:floods',
      sections: [
        { sectionType: 'key_message', title: 'k', content: 'Never walk or drive through floodwater.', displayOrder: 1 },
        { sectionType: 'before', title: 'Get ready', content: ['a', 'b'], displayOrder: 3 },
        { sectionType: 'before', title: 'Supplies', content: ['c'], displayOrder: 4 },
        { sectionType: 'during', title: 'd', content: [{ text: 'Go up.', key: true }], displayOrder: 5 },
      ],
    });
    expect(g.keyMessage).toMatch(/never walk/i);
    expect(g.before).toEqual([{ title: 'Get ready', items: ['a', 'b'] }, { title: 'Supplies', items: ['c'] }]);
    expect(g.during[0]).toEqual({ text: 'Go up.', key: true });
    expect(g.after).toEqual([]);
    expect(g.understand.causes).toEqual([]);
    expect(g.never).toEqual([]);
  });
});

describe('pages use the server when it answers', () => {
  it('Explore shows what the server returns, including a disaster an administrator added', async () => {
    fakeServer({ 'GET /disasters': DISASTER_LIST });
    go('/explore');
    expect(await screen.findByText('Storm Surges')).toBeTruthy();
    expect(screen.getByText(/2 guides shown/i)).toBeTruthy();
    expect(screen.queryByTestId('offline-note')).toBeNull();
  });

  it('Explore shows the offline note and built-in guides when the server is down', async () => {
    go('/explore');
    expect(await screen.findByTestId('offline-note')).toBeTruthy();
    expect(screen.getByText(/10 guides shown/i)).toBeTruthy();
  });

  it('Explore shows an error with a retry button when the server answers with an error', async () => {
    fakeServer({ 'GET /disasters': fail(400, { message: 'Bad thing.' }) });
    go('/explore');
    expect(await screen.findByRole('alert')).toBeTruthy();
    expect(screen.getByRole('button', { name: /try again/i })).toBeTruthy();
  });

  it('a guide page shows 404 for a slug the server does not know (not the built-in copy)', async () => {
    fakeServer({ 'GET /disasters': DISASTER_LIST });
    go('/explore/floods');
    expect(await screen.findByText(/could not find that page/i)).toBeTruthy();
  });

  it('daily tip comes from the server', async () => {
    fakeServer({ 'GET /disasters': DISASTER_LIST, 'GET /safety-tips/daily': { id: 1, title: 'Tip', description: 'Server tip of the day.', stage: 'before' }, 'GET /events/upcoming': [] });
    go('/');
    expect(await screen.findByText('Server tip of the day.')).toBeTruthy();
  });

  it('calendar shows events from the server', async () => {
    const event = { id: 7, title: 'Server Safety Day', description: 'From the database.', importance: 'Because.', suggestedActivity: 'Do this.', imageUrl: 'svg:before', recurrence: 'annual_date', date: '2026-12-01', daysAway: 17 };
    fakeServer({ 'GET /events/upcoming': [event], 'GET /events': [event] });
    go('/awareness-calendar');
    expect(await screen.findByRole('heading', { name: 'Server Safety Day' })).toBeTruthy();
    expect(screen.getByText('Do this.')).toBeTruthy();
  });

  it('Know Your Area offers districts and asks the server for the hazards', async () => {
    const states = [{ state: 'Kerala', hazards: ['floods'], note: 'Server note.', guideSlugs: ['floods'], districts: ['Wayanad', 'Idukki'] }];
    const log = fakeServer({ 'GET /locations/states': states, 'GET /disasters': DISASTER_LIST, 'GET /locations/Kerala/Wayanad/hazards': { state: 'Kerala', district: 'Wayanad', level: 'state', hazards: ['floods'], note: 'n', guideSlugs: ['floods'], disclaimer: 'Server disclaimer.' } });
    go('/know-your-area');
    const user = userEvent.setup();
    await screen.findByRole('option', { name: 'Kerala' });
    await user.selectOptions(screen.getByLabelText('State'), 'Kerala');
    await user.selectOptions(screen.getByLabelText('District'), 'Wayanad');
    expect(await screen.findByText(/Server disclaimer/)).toBeTruthy();
    expect(log.some((l) => l.key === 'GET /locations/Kerala/Wayanad/hazards')).toBe(true);
  });
});

describe('server-marked quiz', () => {
  const quiz = { id: 5, title: 'Floods quiz', category: 'floods', disasterSlug: 'floods', questions: [
    { id: 11, text: 'Server question one?', options: [{ id: 101, text: 'Wade through' }, { id: 102, text: 'Go to higher ground' }] },
    { id: 12, text: 'Server question two?', options: [{ id: 103, text: 'Drive through' }, { id: 104, text: 'Turn around' }] },
  ] };

  it('never receives the answers up front, checks each answer, then submits and shows saved badges', async () => {
    localStorage.setItem('dr.token', 'abc');
    const log = fakeServer({
      'GET /users/profile': { id: 1, name: 'Asha', email: 'a@x.in', role: 'USER' },
      'GET /disasters': DISASTER_LIST,
      'GET /quizzes': [{ id: 5, title: 'Floods quiz', category: 'floods', disasterSlug: 'floods', questionCount: 2 }],
      'GET /quizzes/5': quiz,
      'GET /disasters/slug/floods': { ...DISASTER_LIST[0], sections: [{ id: 1, sectionType: 'key_message', title: 'k', content: 'Never walk or drive through floodwater.', displayOrder: 1 }] },
      'POST /quizzes/5/check': (b) => ({ questionId: b.questionId, selectedOptionId: b.optionId, correctOptionId: b.questionId === 11 ? 102 : 104, correct: b.optionId === (b.questionId === 11 ? 102 : 104), explanation: `Because reasons ${b.questionId}.` }),
      'POST /quizzes/5/submit': { quizId: 5, score: 2, total: 2, percentage: 100, saved: true, newAchievements: ['Quiz Starter', 'Perfect Score'], results: [] },
      'POST /users/achievements': { name: 'x', achievedAt: '2026-11-14T00:00:00Z' },
    });
    go('/explore/floods');
    const user = userEvent.setup();
    await screen.findByText('Server question one?');
    expect(JSON.stringify(quiz)).not.toMatch(/correct/i); // what the server sends has no answers
    await user.click(screen.getByRole('button', { name: 'Go to higher ground' }));
    expect(await screen.findByText('Correct!')).toBeTruthy();
    expect(screen.getByText('Because reasons 11.')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /next question/i }));
    await user.click(await screen.findByRole('button', { name: 'Drive through' }));
    expect(await screen.findByText('Not quite.')).toBeTruthy();
    expect(screen.getByText(/the safe answer/i).textContent).toContain('Turn around');
    await user.click(screen.getByRole('button', { name: /see my result/i }));
    // The server's score is the one that counts (2/2 here), and the badges come from the server.
    expect(await screen.findByTestId('new-badges')).toHaveProperty('textContent', expect.stringContaining('Perfect Score'));
    expect(screen.getByText('2 / 2')).toBeTruthy();
    expect(screen.getByText(/saved to your account/i)).toBeTruthy();
    const submit = log.find((l) => l.key === 'POST /quizzes/5/submit');
    expect(submit.body.answers).toEqual([{ questionId: 11, optionId: 102 }, { questionId: 12, optionId: 103 }]);
    expect(submit.auth).toBe('Bearer abc');
  });
});

describe('accounts', () => {
  it('registers, stores the token, and shows the profile', async () => {
    const log = fakeServer({
      'POST /auth/register': { token: 'tok123', tokenType: 'Bearer', expiresInSeconds: 3600, user: { id: 2, name: 'Ravi', email: 'r@x.in', role: 'USER' } },
      'GET /users/achievements': [{ name: 'Quiz Starter', achievedAt: '2026-11-10T10:00:00Z' }],
      'GET /users/quiz-attempts': [{ quizId: 1, quizTitle: 'Floods quiz', score: 4, total: 5, percentage: 80, completedAt: '2026-11-10T10:00:00Z' }],
      'POST /users/achievements': { name: 'x', achievedAt: '2026-11-10T10:00:00Z' },
    });
    go('/login');
    const user = userEvent.setup();
    await user.click(await screen.findByRole('tab', { name: /create account/i }));
    await user.type(screen.getByLabelText('Your name'), 'Ravi');
    await user.type(screen.getByLabelText('Email'), 'r@x.in');
    await user.type(screen.getByLabelText('Password'), 'Passw0rdX');
    await user.click(screen.getByRole('button', { name: 'Create account' }));
    expect(await screen.findByRole('heading', { name: /hello, ravi/i })).toBeTruthy();
    expect(localStorage.getItem('dr.token')).toBe('tok123');
    expect(await screen.findByText('Floods quiz')).toBeTruthy();
    expect(screen.getByText('4/5')).toBeTruthy();
    expect(log.find((l) => l.key === 'POST /auth/register').body).toEqual({ name: 'Ravi', email: 'r@x.in', password: 'Passw0rdX' });
  });

  it('shows the server message and per-field errors on a failed sign-up', async () => {
    fakeServer({ 'POST /auth/register': fail(400, { message: 'Please fix the highlighted fields.', fieldErrors: { password: 'Password must be 8 to 72 characters.' } }) });
    go('/login');
    const user = userEvent.setup();
    await user.click(await screen.findByRole('tab', { name: /create account/i }));
    await user.type(screen.getByLabelText('Your name'), 'Ravi');
    await user.type(screen.getByLabelText('Email'), 'r@x.in');
    await user.type(screen.getByLabelText('Password'), 'short');
    await user.click(screen.getByRole('button', { name: 'Create account' }));
    expect(await screen.findByText('Password must be 8 to 72 characters.')).toBeTruthy();
    expect(screen.getByText('Please fix the highlighted fields.')).toBeTruthy();
    expect(localStorage.getItem('dr.token')).toBeNull();
  });

  it('shows the lock-out message after too many failed sign-ins', async () => {
    fakeServer({ 'POST /auth/login': fail(429, { message: 'Too many failed sign-in attempts. Please wait 15 minutes and try again.' }) });
    go('/login');
    const user = userEvent.setup();
    await user.type(await screen.findByLabelText('Email'), 'r@x.in');
    await user.type(screen.getByLabelText('Password'), 'whatever1');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(await screen.findByText(/too many failed sign-in attempts/i)).toBeTruthy();
  });

  it('signs the person out when the server says the token has expired', async () => {
    localStorage.setItem('dr.token', 'old');
    fakeServer({ 'GET /users/profile': fail(401, { message: 'Please sign in.' }) });
    go('/profile');
    await waitFor(() => expect(localStorage.getItem('dr.token')).toBeNull());
    expect(await screen.findByRole('heading', { name: /sign in/i })).toBeTruthy();
  });
});

describe('admin area', () => {
  it('asks visitors to sign in', async () => {
    go('/admin');
    expect(await screen.findByText(/please sign in/i)).toBeTruthy();
  });

  it('refuses an ordinary user', async () => {
    localStorage.setItem('dr.token', 't');
    fakeServer({ 'GET /users/profile': { id: 3, name: 'Kid', email: 'k@x.in', role: 'USER' } });
    go('/admin');
    expect(await screen.findByText(/not an administrator/i)).toBeTruthy();
    expect(screen.queryByRole('tab', { name: 'Quizzes' })).toBeNull();
  });

  it('lets an administrator add a resource and shows server validation messages', async () => {
    localStorage.setItem('dr.token', 't');
    let resources = [{ id: 1, title: 'NDMA', description: 'd', websiteUrl: 'https://ndma.gov.in/', category: 'disaster_management' }];
    const log = fakeServer({
      'GET /users/profile': { id: 1, name: 'Admin', email: 'a@x.in', role: 'ADMIN' },
      'GET /disasters': DISASTER_LIST,
      'GET /emergency-resources': () => resources,
      'POST /admin/emergency-resources': (b) => {
        if (!b.websiteUrl.startsWith('https://')) return fail(400, { message: 'Please fix the highlighted fields.', fieldErrors: { websiteUrl: 'Website address must start with http:// or https:// and contain no spaces.' } });
        resources = [...resources, { id: 2, ...b }];
        return resources[1];
      },
    });
    go('/admin');
    const user = userEvent.setup();
    await user.click(await screen.findByRole('tab', { name: 'Resources' }));
    expect(await screen.findByText('NDMA')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /add new/i }));
    await user.type(screen.getByLabelText('Title'), 'State authority');
    await user.type(screen.getByLabelText('Description'), 'Local alerts');
    const url = screen.getByLabelText('Website address');
    await user.clear(url); await user.type(url, 'ftp://bad');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByText(/contain no spaces/i)).toBeTruthy();
    await user.clear(url); await user.type(url, 'https://sdma.example.gov.in/');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByText('State authority')).toBeTruthy();
    const posts = log.filter((l) => l.key === 'POST /admin/emergency-resources');
    expect(posts).toHaveLength(2);
    expect(posts[1].auth).toBe('Bearer t');
  });

  it('builds a quiz request with exactly one correct option', async () => {
    localStorage.setItem('dr.token', 't');
    const log = fakeServer({
      'GET /users/profile': { id: 1, name: 'Admin', email: 'a@x.in', role: 'ADMIN' },
      'GET /disasters': DISASTER_LIST,
      'GET /quizzes': [],
      'POST /admin/quizzes': { id: 50 },
    });
    go('/admin');
    const user = userEvent.setup();
    await user.click(await screen.findByRole('tab', { name: 'Quizzes' }));
    await user.click(await screen.findByRole('button', { name: /add new/i }));
    await user.type(screen.getByLabelText('Title'), 'New quiz');
    await user.type(screen.getByLabelText('First question'), 'Q?');
    await user.type(screen.getByLabelText('Option 1'), 'Wrong');
    await user.type(screen.getByLabelText('Option 2'), 'Right');
    await user.selectOptions(screen.getByLabelText('Correct option'), '2');
    await user.type(screen.getByLabelText(/explanation shown/i), 'Because.');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(log.some((l) => l.key === 'POST /admin/quizzes')).toBe(true));
    const body = log.find((l) => l.key === 'POST /admin/quizzes').body;
    expect(body.title).toBe('New quiz');
    expect(body.questions[0].options).toEqual([{ optionText: 'Wrong', correct: false }, { optionText: 'Right', correct: true }]);
  });
});
