# DisasterReady API

Base URL (local): `http://localhost:8080/api`. Interactive docs: `http://localhost:8080/swagger-ui.html`.

> Status: written and checked against the database and by static review, but **not yet run end to end** (see PROGRESS.md and the First run checklist in README.md).

## Conventions

- JSON in, JSON out. Send a token as `Authorization: Bearer <token>` where needed.
- `category` and `stage` values are lower case in responses (`water`, `before`).
- Errors always look like this:

```json
{ "timestamp": "2026-11-07T10:15:30Z", "status": 400, "error": "Bad Request",
  "message": "Please fix the highlighted fields.", "path": "/api/auth/register",
  "fieldErrors": { "password": "Password must be 8 to 72 characters." } }
```

| Status | Meaning |
|---|---|
| 400 | Invalid input (`fieldErrors` lists each field) |
| 401 | Not signed in, wrong email or password, or the token is missing, expired or invalid |
| 403 | Signed in but not allowed (for example a non-administrator on `/api/admin/**`) |
| 404 | Not found |
| 409 | Already exists (taken email, slug, name or link) |
| 429 | Too many failed sign-ins for this email (5 in 15 minutes) |
| 500 | Server problem. Details are logged, never returned |

## Public: no sign-in needed

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | `{ "status": "UP" }` |
| GET | `/api/disasters` | All disasters. Optional `?category=water` (water, weather, geological, fire) and `?search=flood` |
| GET | `/api/disasters/{id}` | One disaster with all its sections |
| GET | `/api/disasters/slug/{slug}` | Same, by slug, for example `floods` |
| GET | `/api/safety-tips` | All tips |
| GET | `/api/safety-tips/daily` | One general tip for today (India time). Same all day |
| GET | `/api/safety-tips/disaster/{disasterId}` | Tips for one disaster |
| GET | `/api/safety-tips/stage/{stage}` | Tips for `before`, `during` or `after` |
| GET | `/api/emergency-kit/items` | The 15 kit items: `id`, `name`, `why`, `art` |
| GET | `/api/quizzes` | Quiz list. Optional `?category=floods` or `?disaster=floods`. 13 quizzes: one per disaster, plus *General disaster awareness*, *Fire safety* and *Other disasters* (those three have no `disasterSlug`) |
| GET | `/api/quizzes/{id}` | Questions and options, **without** correct answers or explanations |
| POST | `/api/quizzes/{id}/check` | Instant feedback for ONE answer: `{ questionId, optionId }` returns `{ questionId, selectedOptionId, correctOptionId, correct, explanation }`. Both ids required; foreign ids return 400 |
| POST | `/api/quizzes/{id}/submit` | Mark a quiz and reveal the answers (see below) |
| GET | `/api/events` | Awareness days in a year. Optional `?year=2027` (default: this year) |
| GET | `/api/events/upcoming` | Next occurrence of each day from today. Optional `?limit=4` (1 to 20) |
| GET | `/api/emergency-resources` | Official links. Optional `?category=alerts` |
| GET | `/api/locations/states` | States with regional awareness information |
| GET | `/api/locations/districts/{state}` | District names for the six states: `{ state, districts[], available, message }`. Names only; hazards stay state-level |
| GET | `/api/locations/{state}/{district}/hazards` | State-level hazards (`level: "state"`), with a disclaimer. Never a live warning. 404 if the district is not in the state's list |

### Disaster sections

`GET /api/disasters/slug/floods` returns `sections`, each with `sectionType`, `title`, `displayOrder` and structured `content`:

| sectionType | content |
|---|---|
| `key_message` | `"Never walk or drive through floodwater."` |
| `understand` | `{ what, why, causes[], effects[], areas[], how[] }` |
| `warning_signs` | `{ note, signs[] }` |
| `before`, `after` | one section per group (`title` is the group). `content` is `["item", ...]` |
| `during` | `[{ "text": "...", "key": true }, ...]` (`key` marks the most important steps) |
| `never`, `checklist` | `["...", ...]` |
| `related` | `["cyclones", "landslides"]` (slugs) |
| `extra` | `{ "guide": "dch" \| "sdr" \| "heat" }` for illustrated guides |
| `sources` | `[{ "title": "...", "url": "https://..." }]` official reading list |

### Taking a quiz

The site checks each answer with `/check` (so a learner gets feedback straight away) and sends the finished attempt to `/submit`, which is the score that counts and the one that is saved. `/check` only reveals the answer to a question for the option you send; the quiz itself never contains answers.

```bash
curl http://localhost:8080/api/quizzes/1          # questions and options only
curl -X POST http://localhost:8080/api/quizzes/1/submit -H "Content-Type: application/json" \
  -d '{"answers":[{"questionId":1,"optionId":3},{"questionId":2,"optionId":null}]}'
```

Result: `{ quizId, score, total, percentage, saved, newAchievements, results: [{ questionId, selectedOptionId, correctOptionId, correct, explanation }] }`.
Skipped questions count as wrong. `saved` is `true` when you were signed in and the attempt went into your history.
`newAchievements` lists badges this attempt earned (for example `["Quiz Starter", "Perfect Score"]`); it is empty when not signed in.
Unknown question or option ids, or answering a question twice, return 400.

## Accounts

| Method | Path | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | public | `{ name, email, password }`. Always creates an ordinary user. Returns a token |
| POST | `/api/auth/login` | public | `{ email, password }`. Returns a token |
| GET | `/api/users/profile` | signed in | Your name, email and role |
| GET | `/api/users/achievements` | signed in | Your badges, newest first |
| POST | `/api/users/achievements` | signed in | `{ "name": "Pathfinder" }`. Records a game or level badge earned in the browser. Only these names are accepted: Scenario Star, Sharp Eyes, Pathfinder, Kit Complete, Pledge Taken, Safety Beginner, Preparedness Explorer, Emergency Expert, Disaster Champion. Asking twice is fine. Anything else is 400 |
| GET | `/api/users/quiz-attempts` | signed in | Your quiz history: `[{ quizId, quizTitle, score, total, percentage, completedAt }]`, newest first |

### Badges

Quiz badges are awarded **by the server** from real results, so they cannot be faked: **Quiz Starter** (first scoring quiz),
**Perfect Score** (every question right), **Quiz Explorer** (80% or more in 5 different quizzes), **Quiz Champion** (80% or more in every quiz).
Game and level badges are earned in the browser and recorded on request (above). They are for learning and fun.

Passwords: 8 to 72 characters with at least one letter and one number. Stored only as BCrypt hashes.
Auth response: `{ token, tokenType: "Bearer", expiresInSeconds, user: { id, name, email, role, createdAt } }`.

## Administrator only (`/api/admin/**`, role ADMIN)

Every request needs `Authorization: Bearer <admin token>`. Visitors get 401, ordinary users get 403.
Create an administrator by setting `ADMIN_EMAIL` and `ADMIN_PASSWORD` before the first start.

| Method | Path | Description |
|---|---|---|
| POST | `/api/admin/disasters` | `{ name, slug, description, category, illustrationUrl }`. 409 if name or slug exists |
| PUT / DELETE | `/api/admin/disasters/{id}` | Edit / delete (also deletes its sections and tips; its quiz becomes a general quiz) |
| POST | `/api/admin/disasters/{id}/sections` | `{ sectionType, title, content, displayOrder }`. `content` is any JSON value |
| PUT / DELETE | `/api/admin/sections/{sectionId}` | Edit / delete a section |
| POST | `/api/admin/safety-tips` | `{ title, description, stage, disasterId? }` |
| PUT / DELETE | `/api/admin/safety-tips/{id}` | Edit / delete |
| GET | `/api/admin/quizzes/{id}` | Quiz **with** correct answers, for editing |
| POST | `/api/admin/quizzes` | `{ title, description?, category, disasterSlug?, questions: [{ questionText, explanation, options: [{ optionText, correct }] }] }` |
| PUT / DELETE | `/api/admin/quizzes/{id}` | Edit details (`{ title, description?, category, disasterSlug? }`) / delete |
| POST | `/api/admin/quizzes/{id}/questions` | Add a question |
| PUT / DELETE | `/api/admin/questions/{questionId}` | Replace (text, explanation and all options) / delete |
| POST | `/api/admin/events` | `{ title, eventDate, description, importance?, suggestedActivity?, imageUrl?, recurrence, monthOfYear?, dayOfMonth?, weekday?, weekOfMonth? }` |
| PUT / DELETE | `/api/admin/events/{id}` | Edit / delete |
| POST | `/api/admin/emergency-resources` | `{ title, description, websiteUrl, category }`. Link must start with http:// or https:// |
| PUT / DELETE | `/api/admin/emergency-resources/{id}` | Edit / delete |

Sign-in lock-out: 5 failed attempts for one email within 15 minutes returns 429 until the window passes. Held in server memory (resets on restart).

Rules enforced: every question has 2 to 6 options and exactly one correct; slugs are lower-case with hyphens;
event rules are complete (`annual_date` needs month and day; `annual_nth_weekday` needs month, weekday and weekOfMonth 1 to 5; `one_time` uses `eventDate`).
Categories: disaster `water|weather|geological|fire`; quiz `general|floods|earthquakes|cyclones|heatwaves|fire_safety|other`;
resource `alerts|weather|disaster_management|first_aid|evacuation|emergency_service`; stage `before|during|after`.

## Examples

```bash
curl "http://localhost:8080/api/disasters?category=water"
curl http://localhost:8080/api/safety-tips/daily
curl http://localhost:8080/api/events/upcoming
curl http://localhost:8080/api/locations/Tamil%20Nadu/Chennai/hazards

TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login -H "Content-Type: application/json" \
  -d '{"email":"admin@example.in","password":"your-admin-password"}' | python3 -c "import sys,json;print(json.load(sys.stdin)['token'])")
curl -X POST http://localhost:8080/api/admin/safety-tips -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"title":"Keep a torch ready","description":"Keep a torch where you can find it in the dark.","stage":"before"}'
```
