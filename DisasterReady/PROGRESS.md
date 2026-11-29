# DisasterReady: Progress Checklist

Single source of truth for what is done and what is left. Update it at the end of every stage.
Legend: `[x]` done and verified, `[~]` partly done (see note), `[ ]` not started.

**Current stage: all 7 stages written. The frontend is tested (86 tests). The whole Java backend (stages 3 to 6) still needs your first `mvn clean verify` run to count as verified.**

## Stage 1: UI design system and home page
- [x] React + Vite + Tailwind + React Router + Axios + Framer Motion + Lucide project scaffold
- [x] Palette from the brief as Tailwind tokens (with darker "deep" shades for text contrast)
- [x] Nunito (body) and Poppins (headings)
- [x] Reusable UI: Button (5 variants), SectionHeader, DisasterCard, SpeakButton (browser Text-to-Speech)
- [x] Navbar: logo, 8 menu items, Emergency 112 button, hamburger menu below 1280px, Escape closes, skip link
- [x] Footer: about, links, sources, Youth Red Cross message, disclaimer
- [x] Cartoon illustrations (inline SVG, one consistent style): hero scene, all 10 disasters, Before/During/After, 7 section icons
- [x] Home page sections 1 to 9 (hero, intro, explore, before/during/after, kit teaser, learn teasers, calendar, emergency info, footer)
- [x] Working "What Would You Do?" mini scenario on the home page
- [x] Awareness-day dates calculated from rules, not hard-coded years
- [x] Reduced-motion support and visible keyboard focus
- [x] `npm run build` passes; all routes render without runtime errors (server-render smoke test)
- [ ] **Not yet done:** viewed in a real browser at mobile / tablet / desktop widths (no browser in the build environment). Do this first when you run it locally.

## Stage 2: All frontend pages and navigation
- [x] Explore Disasters page: search + 4 category filters + empty state + link to Know Your Area
- [x] Disaster detail template, sections A to I, for all 10 disasters (content in `src/data/content1.js`, `content2.js`)
- [x] Key message callout, "on this page" jump links, audio (Text-to-Speech) buttons on every section
- [x] Illustrated Drop, Cover and Hold On (earthquakes) and Stop, Drop and Roll (building fires) guides
- [x] Heat exhaustion vs heatstroke comparison panel (heatwaves); heatstroke flagged as an emergency
- [x] Per-disaster interactive checklist (saved in LocalStorage) and 5 to 6 question quiz each (53 questions total)
- [x] Quiz engine: 4 options (shuffled each attempt), instant feedback, explanation, progress bar, score, results, retry, best score saved
- [x] Safety Guide: Before / During / After with illustrations, plus Myth vs Fact, Family Plan, Pledge entry cards
- [x] Emergency Kit Builder: 15 illustrated items, tick, % complete, progress bar, missing list, reset, LocalStorage, print, download .txt, customisation notes
- [x] Learn & Play hub: all disaster quizzes with best scores, What Would You Do? scenario
- [x] Awareness Calendar: month grid, click a day for details (date, explanation, importance, activity, cartoon), upcoming list
- [x] Know Your Area (state level, six states from the brief), with "not a prediction tool" notice
- [x] Emergency Help (112 call button, what to say, official links, disclaimer)
- [x] About (with Youth Red Cross, student actions, references)
- [x] Myth vs Fact (15 items, filter, reveal), Family Emergency Plan (private, LocalStorage, print), Safety Pledge + badge
- [x] Site-wide search (disasters, safety tips, kit items, myths, resources, pages) and a search button in the navbar
- [x] All placeholder routes replaced; 404 page; pages lazy-loaded
- [x] 37 automated tests pass (`npm test`): every route, all 10 guides, quiz scoring, kit and checklist persistence, search, calendar dates, pledge, mobile menu
- [~] Cartoon illustrations per safety step: only the two guides above have step-by-step art. Other guides use the scene illustration plus numbered steps. (Stage 7 polish if time allows)
- [ ] **Not yet done:** checked in a real browser (mobile/tablet/desktop), screen-reader pass, colour-contrast audit
- [ ] **Not yet done:** Know Your Area district selector (needs reliable official data; the control is shown as "coming soon")

## Stage 3: Spring Boot backend and MySQL
Written in full. **Not yet compiled or started** (see "How far Stage 3 is verified" below).
- [x] Spring Boot 3.3.5 project (Java 17+), Maven, layered packages `com.disasterready.{config,controller,service,repository,entity,dto,exception,security,util}`
- [x] MySQL configuration through environment variables (`backend/.env.example`), `docker-compose.yml` for a local MySQL
- [x] CORS from `CORS_ALLOWED_ORIGINS` (default `http://localhost:5173`)
- [x] 11 JPA entities (all from the brief) with relationships: Disaster 1-N DisasterSection, Quiz 1-N Question 1-N QuizOption, User 1-N QuizAttempt / UserAchievement, SafetyTip N-1 Disaster (optional)
- [x] `schema.sql`: 11 tables, foreign keys with cascade deletes, unique keys, CHECK constraints for every enum, safe to re-run
- [x] `data.sql`: the 10 disaster summaries (idempotent)
- [x] 11 repositories
- [x] Global exception handler: one JSON error shape, validation errors per field, no stack traces or internals leaked
- [x] Bean Validation on sign-up and login
- [x] Security: stateless JWT, BCrypt passwords, roles USER / ADMIN, JSON 401 and 403, `/api/admin/**` admin-only, public sign-up can never create an admin
- [x] Administrator created from `ADMIN_EMAIL` / `ADMIN_PASSWORD` (never hard-coded)
- [x] Working slice: `/api/health`, `/api/auth/register`, `/api/auth/login`, `/api/users/profile`, `/api/users/achievements`, `/api/disasters` (+ `/{id}`, `/slug/{slug}`)
- [x] Swagger UI at `/swagger-ui.html`, API notes in `docs/API.md`
- [ ] **You need to run:** `cd backend && mvn clean verify` and `mvn spring-boot:run`, then the curl examples in `docs/API.md`. Send me the output of any failure.
- [ ] Automated backend tests (Stage 7; none written yet)
- [ ] Login rate limiting / lockout (not implemented; do before any public deployment)

### How far Stage 3 is verified
Verified here, for real:
- `schema.sql` and `data.sql` ran on MariaDB 10.11 (MySQL-compatible) twice with no errors and no duplicate rows
- The database rejected every bad value tested (unknown enum value, duplicate slug / email / achievement, missing parent row, month 13, score above total) and cascade deletes worked
- A script compared all 62 entity columns with the real tables (names and NOT NULL) and all 7 enums with the CHECK constraints: no mismatches
- All 59 Java files parse with no syntax errors, and no unresolved references to my own classes

NOT verified, because Maven Central cannot be reached from my build environment:
- Compilation against Spring Boot, Spring Security, Hibernate and jjwt
- Application start-up, the HTTP endpoints, JWT login, CORS and the admin rule
- MySQL 8 itself (I used MariaDB). The SQL is plain and standard, but a first run on MySQL 8 is the real test
- `DDL_AUTO=validate` is best effort: Hibernate can be strict about `TEXT` and `BOOLEAN` column types even when the mapping works

## Known issues and notes
- `illustration_url` stores `svg:<slug>`. The frontend must map that to its built-in cartoons (Stage 6)

## Stage 4: Disaster content and APIs
Written in full. Content in the database is **verified against the frontend source**. The Java is **not yet compiled or run**.
- [x] Schema extended: 11 section types (key message, understand, warning signs, before, during, after, never, checklist, related, extra, sources), quiz-to-disaster link, `seed_history`
- [x] `tools/generate-seed.mjs` builds `data.sql` from the frontend content (one source of truth). Loads once, never undoes admin edits or deletions
- [x] Seed: 10 disasters, 144 guide sections, 103 safety tips (31 general + per-disaster), 10 quizzes, 53 questions, 212 options (exactly one correct each), 4 awareness days (rules, not fixed years), 5 official resources
- [x] Public API, every endpoint in the brief: disasters, safety tips (+ daily), emergency kit, quizzes (answers hidden until submit), events (+ upcoming), emergency resources, locations
- [x] Quiz submit: marks answers, rejects foreign question/option ids and duplicates, saves the attempt when signed in
- [x] Admin API (role ADMIN): disasters and sections, safety tips, quizzes and questions (exactly one correct option enforced), events (repeat rules validated), resources (http/https links only)
- [x] Location data limited to the six states in the brief, state level only, always with a "not a risk assessment, not a live warning" disclaimer. District list is empty on purpose
- [x] "Read more from official sources" section on every guide (NDMA, NIDM, Sachet, plus IMD or 112 where relevant). This is a reading list, not a claim that each sentence was copied from those sources
- [x] Unit tests written for date rules and quiz scoring (`backend/src/test`)
- [x] `docs/API.md` rewritten for all endpoints
- [ ] **You need to run:** `mvn clean verify` (this also runs the unit tests), `mvn spring-boot:run`, then the examples in `docs/API.md`
- [ ] Admin interface in the frontend (Stage 6)
- [ ] District-level information (needs reliable official data)
- [ ] Full expert review of all 10 guides (see the verification log below for what has been checked)

### How far Stage 4 is verified
Verified here, for real:
- `schema.sql` and `data.sql` load on MariaDB, run statement by statement the way Spring splits them (12 + 9 statements, 0 failures), and are safe to repeat (counts unchanged)
- Every guide and all 53 quiz questions were rebuilt from the database and compared with the frontend source: text, options, correct answer and explanation match exactly
- Database integrity: valid JSON in every section, exactly one correct option and four options per question, every disaster has a quiz and a key message
- Date rules and quiz scoring were compiled and run with the real JDK: 27 checks pass (second Saturday of September for 2026 to 2030, 29 February, a missing fifth weekday, "next occurrence" from today, skipped questions...)
- Entities vs tables: 63 columns and 7 enums match. All 112 Java files parse. No unresolved references to my own classes
- Frontend: 37 tests still pass after the content corrections

NOT verified (no access to Maven Central from my build environment):
- Compilation against Spring and Hibernate, start-up, the HTTP endpoints, JWT and admin rules, JSON mapping of the DTOs
- The JUnit tests themselves (I ran the same assertions with a plain Java program instead)
- MySQL 8 itself (I used MariaDB 10.11)

### Content verification log (checked against sources in this session)
| Claim in the guides | Result | Source type |
|---|---|---|
| Wait 30 minutes after the last thunder; lightning victims are safe to touch; avoid showers and plumbing | Confirmed | US National Weather Service / NOAA. I did not find the Indian (NDMA) text |
| Heatwave: stay in at noon to 3 pm, drink often even if not thirsty, ORS / lassi / buttermilk, avoid alcohol, tea, coffee and fizzy drinks, never leave children or pets in vehicles, light cotton, cover the head, no fluids for a confused or unconscious heatstroke patient | Confirmed. **Corrected**: replaced coconut water with lassi and torani (NDMA's list), added "wear footwear" and "avoid cooking in the hottest hours" | NDMA do's and don'ts (via public pages that reproduce them) |
| IMD colour codes: yellow = be aware, orange = be prepared, red = take action | Confirmed | IMD explainers in the press |
| Earthquake: Drop, Cover, Hold On; no lifts; away from windows; outdoors keep away from buildings, trees, poles; pull over in the open in a car | Confirmed | NDMA / NDRF advisories |
| Earthquake: doorways | **Corrected**. NDMA allows a doorway only if it is very close and known to be strongly supported. The "never" list and the myth card now say that instead of an absolute rule | NDMA do's and don'ts (IMD-hosted copy) |
| 112 is the single national number for police, fire and ambulance | Confirmed. The separate fire number 101 is being merged into 112, so the site correctly shows only 112. Emergency Help now says 112 covers fire | Government and press reports 2019 to 2026 |
| International Day for Disaster Risk Reduction: 13 October | Confirmed | UN |
| World Tsunami Awareness Day: 5 November | Confirmed | UN General Assembly resolution 70/203 |
| World First Aid Day: second Saturday of September (12 September 2026) | Confirmed | IFRC |
| World Environment Day: 5 June | **Not re-checked** in this session (a long-standing UN date) | none |

Everything else in the guides (for example the flood, cyclone, landslide, forest fire, building fire, drought and tsunami steps) has **not** been compared with the official documents yet. A qualified reviewer should do this before public release.

## Stage 5: Quizzes and interactive features
Frontend finished and tested. PDFs built and checked. Backend additions written, **not compiled or run**.
- [x] **Disaster Awareness Quiz** (`/learn-and-play/quiz`): the 7 categories from the brief (General, Floods, Earthquakes, Cyclones, Heatwaves, Fire safety, Other disasters), 5 to 10 questions each, 4 options, instant feedback, explanations, score, progress bar, results page, retry, best scores saved. Added a new 8-question General quiz and two curated 8-question sets (Fire safety, Other disasters)
- [x] **What Would You Do?** (`/learn-and-play/scenarios`): 8 scenarios (earthquake, flood, cyclone, landslide, heatwave, lightning, building fire, tsunami). Each says whether the choice is safe, why, what to do instead and what to do next. The home page teaser uses scenario 1
- [x] **Safe or Unsafe?** (`/learn-and-play/safe-or-unsafe`): 12 new cartoon situations (6 safe, 6 unsafe), shuffled each round, with explanations and a results screen
- [x] **Emergency Escape Challenge** (`/learn-and-play/escape`): 3 illustrated maps of made-up places (a school fire, a village flood, a seaside tsunami). Pick a route A, B or C. The safe route turns green, a wrong pick red. Clearly labelled as a game, not a navigation system
- [x] **Disaster Champion** (`/learn-and-play/champion`): points (max 250) from quizzes, scenarios, Safe or Unsafe, escapes, kit and pledge; the four levels (Safety Beginner, Preparedness Explorer, Emergency Expert, Disaster Champion); 9 badges; breakdown; reset. Saved in this browser only
- [x] Listen (Text-to-Speech) buttons on scenarios, escape challenges and Safe or Unsafe cards
- [x] **Downloadable illustrated PDF guides**: 12 PDFs in `frontend/public/guides/` (10 disaster guides, Emergency Kit checklist, Before/During/After) with cartoons, the key message, all steps, never-do list and a tick-box checklist. Download buttons on each guide, the Emergency Kit page and the Safety Guide. Rebuild with `tools/export-guide-assets.mjs` + `tools/build_guide_pdfs.py`
- [x] Backend: the 3 category quizzes seeded as `content-v2` (added on top of existing databases without touching admin data); `GET/POST /api/users/achievements`, `GET /api/users/quiz-attempts`; server-awarded quiz badges after each submit; `newAchievements` in the submit result
- [x] Tests: 69 frontend tests (was 37), 32 plain-Java checks of the badge rules, JUnit tests written for the backend rules
- [ ] **You need to run:** `mvn clean verify` and the new endpoints in `docs/API.md` (this now also covers Stage 3 and 4)
- [ ] Syncing progress to the account (Stage 6): the frontend keeps everything in LocalStorage for now
- [ ] Look at all new pages in a real browser, on a phone too (not done: no browser here)

### How far Stage 5 is verified
Verified here, for real:
- 69 frontend tests pass: every new route, a full category quiz, scenario play (wrong answer shows "do this instead"), a full 12-card Safe or Unsafe round, all three escapes (wrong route, retry, all complete), points, level boundaries (0, 1, 49, 50, 119, 120, 199, 200), every badge rule, reset (keeps kit, plan and pledge), and that each listed PDF exists and is a real PDF
- All 12 situation scenes and all 3 maps were rendered and looked at; two scenes and three labels were fixed because of it
- The PDFs were rendered and looked at. A script checked there are no stranded headings and that each guide contains its key message, every "never" item, every checklist item and every during-step
- Seed: fresh database, an upgrade from a Stage 4 database that already had an admin-created quiz, and repeat runs all give the right counts (13 quizzes, 77 questions, 308 options) and the admin quiz is untouched. The new quizzes match the frontend source exactly
- Badge names: all 13 match between the frontend and the Java. Badge rules pass 32 checks with the real JDK
- All 116 Java files parse; no unresolved references to my own classes

NOT verified: compiling and running the new Java (achievements service, new endpoints, changed quiz submit) against Spring; the JUnit tests; the PDFs in other PDF readers (checked with PyMuPDF only).

### Notes on this stage
- The scenarios, situations and escape maps reuse the advice in the disaster guides (including the corrections made in Stage 4). They have not had a separate expert review
- The PDFs use the same text as the guides, so they carry the same review status
- Quiz Champion on the server means "80% or more in every quiz that exists", so quizzes an administrator adds raise the bar. In the browser it means the 13 built-in quizzes
- Game and level badges can be claimed by any signed-in user, so they are for fun only

## Stage 6: Frontend-backend integration
- [x] Axios client with sign-in token, 401 handling (expired token signs the person out), `errorMessage` / `fieldErrors` helpers
- [x] `useApi` hook: loading, error (with retry) and offline states. Built-in content is used ONLY when the server cannot be reached, with a visible note
- [x] Pages now read from the API: Explore, home Explore section, disaster guides (sections adapted to the guide layout, 404 for unknown slugs), quiz hub and guide quizzes, awareness calendar and home calendar, daily tip, Emergency Help resources, Emergency Kit items, Know Your Area
- [x] Quizzes loaded without answers. New `POST /api/quizzes/{id}/check` gives instant per-question feedback; `/submit` scores and saves; server badges shown on the result
- [x] Sign up / sign in page, profile (badges, quiz history), account button in the navbar, game badges and levels synced to the account
- [x] Admin interface (`/admin`, ADMIN role): disasters + guide sections (JSON), safety tips, quizzes + questions (exactly one correct option), awareness events, emergency resources. Shows the server's validation messages
- [x] Know Your Area district picker (names for the six states; hazards stay state-level, nothing invented)
- [x] Login rate limiting (5 failures per email per 15 minutes, HTTP 429)
- [x] Fixed: awareness-day `<time>` dates were one day early for visitors in India (UTC conversion)
- [x] 17 frontend API tests against a simulated server (listed in README)
- [ ] **Not run against the real backend.** Do the First run checklist in README.md
- [~] Safety Guide page, site search and Learn & Play list still use built-in data (the API has the tips and could serve them)

### How far Stage 6 is verified
Verified here: frontend build passes, 86 tests pass (69 earlier tests in offline-fallback mode, 17 new ones with a fake server that checks request bodies, auth header, error messages and permission screens).
NOT verified: any real HTTP call to Spring Boot; CORS; `/check`, the login limiter and the district changes in Java (written carefully, never compiled; a JUnit test for the limiter exists but has not run); MySQL 8 itself.

## Stage 7: Testing and final improvements
- [x] Frontend: every route, all 10 guides, all quiz categories, kit and checklist, forms, auth, admin permissions, error / offline states (86 tests)
- [x] README rewritten (run steps, env vars, first-run checklist, features, known limits), docs/API.md updated
- [ ] **Backend compile and tests (`mvn clean verify`)**, real database persistence, real auth and admin permission checks
- [ ] Responsive pass on a phone / tablet / desktop in a real browser; screen-reader and colour-contrast audit
- [ ] Expert review of all safety content against NDMA / NIDM / IMD (see "Safety content is unreviewed" below)
- [ ] Bundle is one 530 kB main chunk (pages are lazy-loaded); split further if load time matters

## Known gaps and decisions
- **Reference image:** the brief mentions an attached cartoon reference, but no image arrived. Illustrations were designed from the written description and palette. Send the image and I will align colours, line weight and character style to it.
- **Safety content is unreviewed.** All 10 guides were written in plain English from general public-safety guidance, not copied from or checked against the official documents. A reviewer must compare every instruction with NDMA / NIDM / IMD material before release. Specific choices to confirm: the "30 minutes after last thunder" rule, the noon to 3 pm heat window, wording on Drop-Cover-Hold-On, and the tsunami/earthquake advice.
- **Fire emergency number:** only 112 is used. A separate fire-service number was left out on purpose because the brief says not to add numbers. If you want it, confirm it from an official source and add it to `src/data/resources.js`.
- **Quiz answer positions:** several quizzes had the correct answer in the same slot. The quiz engine now shuffles options each attempt.
- **Built-in data:** `src/data/` is the single source of truth for the database seed (`tools/generate-seed.mjs`) and the offline fallback. The pages read from the API first.
- **Contact information:** not provided, so the footer has none.
- **Illustrations:** hand-built SVG instead of generated or stock images, to keep one consistent style and avoid licensing issues.
