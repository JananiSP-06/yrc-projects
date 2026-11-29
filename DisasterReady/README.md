# DisasterReady

**Be Aware. Be Prepared. Stay Safe.**

DisasterReady is a cartoon-style disaster awareness and preparedness website for people in India. It teaches visitors, especially school and college students, how to recognise disasters, prepare for them, stay safe during them and recover afterwards. It is built as a real full-stack application: a React website talking to a Spring Boot API with a MySQL database.

> **This is an educational website.** It does not replace emergency services or official instructions. In a real emergency call **112** and follow your local authorities. The safety content has **not yet been reviewed by a disaster-management expert**. Have it reviewed against NDMA / NIDM / IMD guidance before any public release.

---

## Contents

1. [What the project does](#1-what-the-project-does)
2. [Technology](#2-technology)
3. [What is inside the zip](#3-what-is-inside-the-zip)
4. [First-time setup from the zip](#4-first-time-setup-from-the-zip)
5. [Starting the project on later days](#5-starting-the-project-on-later-days)
6. [Settings (environment variables)](#6-settings-environment-variables)
7. [The complete workflow: what you can do](#7-the-complete-workflow-what-you-can-do)
8. [Points, levels and badges](#8-points-levels-and-badges)
9. [How the website and the server work together](#9-how-the-website-and-the-server-work-together)
10. [Privacy and data](#10-privacy-and-data)
11. [Testing](#11-testing)
12. [Maintenance tools](#12-maintenance-tools)
13. [Troubleshooting](#13-troubleshooting)
14. [Known limits](#14-known-limits)
15. [Sources](#15-sources)

---

## 1. What the project does

The site is built around three activities:

| Activity | Meaning | Where |
|---|---|---|
| **Learn** | Understand disasters and their causes | Explore Disasters, Safety Guide, Myth vs Fact, Know Your Area, Awareness Calendar |
| **Prepare** | Learn precautions and prepare supplies | Emergency Kit Builder, Family Emergency Plan, Safety Pledge, downloadable PDF guides |
| **Practise** | Test what you learned | Quizzes, What Would You Do?, Safe or Unsafe?, Emergency Escape Challenge, Disaster Champion |

It covers ten disasters, each with its own illustrated guide: **Floods, Earthquakes, Cyclones, Landslides, Heatwaves, Thunderstorms and Lightning, Forest Fires, Building Fires, Droughts and Tsunamis.**

Design: soft cartoon illustrations, rounded cards, a pastel palette (blue for information, green for safe actions, orange for precautions, red for dangers, yellow for tips), and friendly fonts (Nunito and Poppins). The illustrations are drawn in code (SVG) in one consistent style. There are no real disaster photographs.

---

## 2. Technology

| Part | Technology |
|---|---|
| Website (frontend) | React 18, Vite, Tailwind CSS, React Router, Axios, Lucide icons |
| Server (backend) | Java 17+, Spring Boot 3.3, Spring Web, Spring Data JPA, Spring Security (JWT), Bean Validation, Swagger UI |
| Database | MySQL 8+ |
| Tests | Vitest and React Testing Library (frontend), JUnit (backend) |

The frontend and backend are two separate programs that talk through a REST API.

---

## 3. What is inside the zip

```
DisasterReady/
  README.md                 this file
  PROGRESS.md               build log and verification status
  docker-compose.yml        optional: runs MySQL in Docker
  docs/API.md               every API endpoint, with examples
  frontend/                 the website
    src/
      pages/                one file per page (Home, Explore, Quiz, Admin...)
      components/           illustrations, cards, games, navbar, footer
      services/             API client (api.js) and data adapters (content.js)
      hooks/ context/       data loading, sign-in state
      data/                 built-in content (also the source of the database seed)
      __tests__/            automated tests
    public/guides/            the 12 illustrated PDF guides
    .env.example
  backend/                  the server
    src/main/java/com/disasterready/
      config controller service repository entity dto exception security util
    src/main/resources/
      application.properties
      schema.sql            database tables
      data.sql              starting content (generated)
      seed/                 kit items and area data
    .env.example
  tools/                    scripts that regenerate the seed data and PDF guides
```

The zip does **not** contain `node_modules` (the frontend libraries) or the compiled backend. They are downloaded on your first run.

---

## 4. First-time setup from the zip

### 4.1 Install the tools (once)

| Tool | Version | Check it with |
|---|---|---|
| Node.js | 18 or newer | `node -v` |
| JDK (Java) | 17 or newer | `java -version` |
| Maven | 3.9 or newer | `mvn -v` |
| MySQL Server | 8 or newer | `mysql --version` |

Docker is **optional**. It is only an easy way to run MySQL. You can install MySQL directly instead (step 4.3, Option B).

### 4.2 Unzip

Unzip the file anywhere without spaces in the path, for example `C:\Projects\DisasterReady` on Windows. The commands below assume that folder.

### 4.3 Set up the database

**Option A: Docker**
```bash
cd DisasterReady/backend
cp .env.example .env          # then edit .env: set DB_PASSWORD and DB_ROOT_PASSWORD
cd ..
docker compose --env-file backend/.env up -d mysql
```

**Option B: MySQL installed on your computer (no Docker)**

Open a MySQL prompt as the root user (`mysql -u root -p`) and run:
```sql
CREATE DATABASE disasterready CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'disasterready'@'localhost' IDENTIFIED BY 'DevPass123';
GRANT ALL PRIVILEGES ON disasterready.* TO 'disasterready'@'localhost';
FLUSH PRIVILEGES;
```
Use your own password in place of `DevPass123`. Keep it simple while testing; avoid characters such as `$`, which PowerShell treats specially.

Check that the login works before going further:
```powershell
mysql -u disasterready -pDevPass123 disasterready -e "SELECT 1;"
```
You do not import any SQL by hand. The backend creates the tables and loads the starting content the first time it starts.

### 4.4 Start the backend (terminal 1)

The backend reads **environment variables**, not the `.env` file. Set them in the same terminal window where you run Maven. If you open a new window, set them again.

**Windows (PowerShell)**
```powershell
cd C:\Projects\DisasterReady\backend
$env:DB_PASSWORD    = 'DevPass123'
$env:JWT_SECRET     = 'dev-secret-at-least-32-characters-long-123'
$env:ADMIN_EMAIL    = 'admin@example.in'
$env:ADMIN_PASSWORD = 'YourAdminPass1'
mvn spring-boot:run
```
Use single quotes so special characters are not changed.

**macOS / Linux**
```bash
cd DisasterReady/backend
export DB_PASSWORD='DevPass123'
export JWT_SECRET='dev-secret-at-least-32-characters-long-123'
export ADMIN_EMAIL='admin@example.in'
export ADMIN_PASSWORD='YourAdminPass1'
mvn spring-boot:run
```

What these mean:
- `DB_PASSWORD`: the password you gave the `disasterready` MySQL user.
- `JWT_SECRET`: required, at least 32 characters. It signs sign-in tokens. Use a long random value for anything other than local testing (`openssl rand -base64 48`).
- `ADMIN_EMAIL` / `ADMIN_PASSWORD`: creates your administrator account at start-up if it does not exist yet. The password needs 8 to 72 characters with at least one letter and one number. Without these two variables there is no administrator.

The first start takes a little longer because the tables and content are created. Wait for a line saying the application started on port 8080, then check:
```bash
curl http://localhost:8080/api/health
```
You should get `{"status":"UP"}`. Open **http://localhost:8080/swagger-ui.html** to browse the API.

(Optional) To compile and run the backend tests first, run `mvn clean verify` before `mvn spring-boot:run`.

> Port 8080 is the **server**. It has no web page of its own, so a blank page there is normal.

### 4.5 Start the website (terminal 2)

```bash
cd DisasterReady/frontend
cp .env.example .env          # Windows: copy .env.example .env
npm install                   # first time only, downloads the libraries
npm run dev
```
Open **http://localhost:5173**.

### 4.6 Check that everything is connected

1. Open **Explore Disasters**. You should see ten guides and **no** yellow note saying "The server is not reachable". If you see that note, the website is showing its built-in copy instead of the server (see [Troubleshooting](#13-troubleshooting)).
2. Click the person icon in the top bar, choose **Create account**, and register.
3. Take a quiz. Open **Profile**: the score and a "Quiz Starter" badge should be there.
4. Sign out, then sign in with the administrator email and password. Open **/admin**.

---

## 5. Starting the project on later days

1. Make sure MySQL is running (Windows: the "MySQL80" service; Docker: `docker compose --env-file backend/.env up -d mysql`).
2. Terminal 1: set the environment variables again, then `mvn spring-boot:run`.
3. Terminal 2: `npm run dev` in `frontend`.
4. Open http://localhost:5173.

Your data is kept in MySQL, so accounts, scores and anything an administrator edited are still there. The starting content only loads once and does not overwrite later edits.

---

## 6. Settings (environment variables)

### Backend (`backend/.env.example` lists them all)

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `DB_PASSWORD` | yes | empty | Password of the MySQL user |
| `JWT_SECRET` | **yes** | none | Signs sign-in tokens. 32+ characters. The server refuses to start without it |
| `DB_USERNAME` | no | `disasterready` | MySQL user |
| `DB_URL` | no | `jdbc:mysql://localhost:3306/disasterready?...` | Database address. Change if MySQL uses another host or port |
| `JWT_EXPIRATION_MINUTES` | no | `60` | How long a sign-in lasts |
| `CORS_ALLOWED_ORIGINS` | no | `http://localhost:5173` | Website addresses allowed to call the API. Comma-separated |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | no | empty | Creates the administrator at start-up |
| `PORT` | no | `8080` | Server port |
| `DDL_AUTO` | no | `none` | Set to `validate` to check the code matches `schema.sql` |

### Frontend (`frontend/.env`)

| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_URL` | `http://localhost:8080/api` | Where the website finds the server. Restart `npm run dev` after changing it |

---

## 7. The complete workflow: what you can do

### 7.1 As any visitor (no account needed)

| Page | Address | What you can do |
|---|---|---|
| **Home** | `/` | See the hero, the ten disaster cards, Before / During / After, the kit teaser, a daily safety tip, a featured quiz and scenario, upcoming awareness days and the 112 box |
| **Explore Disasters** | `/explore` | Search by name and filter by type: water, weather, geological, fire |
| **Disaster guide** | `/explore/floods` (and nine others) | Read one full guide (see 7.2) |
| **Safety Guide** | `/safety-guide` | General Before, During and After advice with illustrations |
| **Emergency Kit** | `/emergency-kit` | Tick the 15 kit items, see the percentage and the missing items, reset, save progress, print or download the checklist |
| **Learn & Play** | `/learn-and-play` | The hub for all games and your progress |
| **Quizzes** | `/learn-and-play/quiz` | 13 quizzes, instant feedback, explanation after every answer, score, retry |
| **What Would You Do?** | `/learn-and-play/scenarios` | 8 fictional emergencies. Choose an action and see why it is safe or unsafe |
| **Safe or Unsafe?** | `/learn-and-play/safe-or-unsafe` | Judge 12 illustrated situations |
| **Escape Challenge** | `/learn-and-play/escape` | Pick the safe route on 3 illustrated fictional maps. It is a game, not a real navigation tool |
| **Disaster Champion** | `/learn-and-play/champion` | Your points, level and badges |
| **Awareness Calendar** | `/awareness-calendar` | Monthly calendar of awareness days. Click a day for its meaning, importance, a suggested activity and artwork |
| **Emergency Help** | `/emergency-help` | 112, official links (NDMA, SACHET alerts, IMD, NIDM, 112 India), what to say on a call, disclaimer. The red button in the top bar goes here from every page |
| **Know Your Area** | `/know-your-area` | Choose a state and district to see the hazards people there prepare for and the matching guides. This is general awareness, not a live warning or a risk prediction |
| **Myth vs Fact** | `/myth-vs-fact` | 15 common myths with the correct facts |
| **Family Emergency Plan** | `/family-plan` | A private form for contacts, meeting points, safe places and special needs. Saved only in your browser. Can be printed |
| **Safety Pledge** | `/safety-pledge` | Take the pledge and receive a badge |
| **Search** | `/search` | Search disasters, tips and resources |
| **About** | `/about` | What the project is, why preparedness matters, youth participation, the Youth Red Cross, references |

Every instruction block has a **speaker button** that reads it aloud using your browser's built-in voice. Illustrated **PDF guides** (one per disaster, plus Before / During / After and the kit checklist) can be downloaded from the guide pages.

### 7.2 Inside a disaster guide

Every one of the ten guides follows the same structure:

1. A **key message** (for example "Never walk or drive through floodwater.")
2. **Understanding it**: what it is, why it happens, causes, effects, vulnerable areas of India, and how it develops
3. **Warning signs** (and a note that not every disaster gives warning)
4. **Before**: how to prepare, supplies, protecting family, securing the home, official warnings, contacts
5. **During**: numbered steps, with the most important ones highlighted
6. **After**: returning safely, new dangers, helping others, when to get professional help
7. **Never do this**: red and orange warning cards
8. An **interactive checklist** for that disaster
9. A **quiz** (5 to 6 questions) with instant feedback
10. **Related guides** and **official sources**

The Earthquake guide includes an illustrated Drop, Cover and Hold On guide, the Building Fire guide includes Stop, Drop and Roll, and the Heatwave guide includes a heat-illness guide.

### 7.3 With an account

Click the person icon, then **Create account** (name, email, password with 8 to 72 characters including a letter and a number).

| You can | Details |
|---|---|
| Save quiz scores | Every quiz taken while signed in is stored with the date |
| Earn quiz badges | Quiz Starter, Perfect Score, Quiz Explorer, Quiz Champion. The server awards them from your real results |
| Keep game badges | Scenario Star, Sharp Eyes, Pathfinder, Kit Complete, Pledge Taken and your level are saved to the account |
| See your history | **Profile** (`/profile`) shows your badges and quiz history |

After 5 wrong passwords for the same email within 15 minutes, sign-in is locked for the rest of that window.

### 7.4 As the administrator (`/admin`)

Sign in with the administrator email and password. The **Admin** link also appears on your profile. Ordinary users and visitors cannot open it.

| Tab | What you can do |
|---|---|
| **Disasters** | Add, edit or delete a disaster. Open **Guide sections** under a disaster to edit its content (the content is JSON, see `docs/API.md`) |
| **Safety tips** | Add, edit or delete tips, general or for one disaster, for Before, During or After |
| **Quizzes** | Add, edit or delete quizzes, and under **Questions** add, edit or delete questions. Every question has 2 to 6 options with exactly one correct |
| **Events** | Add, edit or delete awareness days: a fixed yearly date, the Nth weekday of a month, or one-time |
| **Resources** | Add, edit or delete official links shown on Emergency Help. Links must start with `http://` or `https://` |

Changes appear on the website straight away. Deleting a disaster also deletes its sections and tips, and its quiz becomes a general quiz. The server's validation messages are shown next to the field that needs fixing.

### 7.5 Working without the server

If the server cannot be reached, pages fall back to the built-in copy of the content and show a small note. Learning pages, games, kit, family plan and pledge still work. Accounts, saved scores and the admin area need the server.

---

## 8. Points, levels and badges

Points are kept in your browser. The maximum is **250**.

| Source | Points |
|---|---|
| Each of the 13 quizzes | up to 10 each |
| Each of the 8 What Would You Do? scenarios | 5 each |
| Safe or Unsafe? | up to 20 |
| Each of the 3 Escape Challenge maps | 10 each |
| Emergency Kit | up to 20 |
| Safety Pledge | 10 |

| Level | Points needed |
|---|---|
| Safety Beginner | 1 |
| Preparedness Explorer | 50 |
| Emergency Expert | 120 |
| Disaster Champion | 200 |

Badges: Quiz Starter, Perfect Score, Quiz Explorer (80% or more in 5 quizzes), Quiz Champion (80% or more in all quizzes), Scenario Star, Sharp Eyes, Pathfinder, Kit Complete, Pledge Taken. Badges and levels are for learning and fun.

---

## 9. How the website and the server work together

- Pages load disasters, guides, quizzes, events, resources, kit items, the daily tip and the state and district list from the API. Each shows a loading state, and an error box with a **Try again** button if the server reports a problem.
- **Quizzes never contain the answers.** Each choice is checked by the server so feedback is instant, and the finished attempt is submitted for scoring and, when signed in, saved with any new badges.
- Passwords are stored only as BCrypt hashes. Sign-in uses a time-limited token.
- The API is documented in [`docs/API.md`](docs/API.md) and, while the backend runs, at http://localhost:8080/swagger-ui.html.

---

## 10. Privacy and data

- **In your browser only (LocalStorage):** emergency kit ticks, family plan, pledge, quiz best scores, game progress.
- **In the database:** account name, email, a hashed password, quiz attempts and badges.
- Nothing in the Family Plan is ever sent to the server or shown publicly.
- The site shows **no live warnings and invented risk levels**. For real alerts it links to official sources.

---

## 11. Testing

```bash
cd frontend
npm test            # 87 tests: every route, quizzes, games, points and badges, kit, calendar, search,
                    # accounts, admin permissions, error and offline states
npm run build       # production build into frontend/dist

cd ../backend
mvn clean verify    # JUnit tests: date rules, quiz scoring, badge rules, login limiter
```

Manual check list: every menu link; all ten guides; all quiz categories; the kit checklist (tick, reload, still ticked); sign up, sign in, sign out; a quiz while signed in appears in Profile; a non-admin cannot open `/admin`; the layout on a phone-sized window.

---

## 12. Maintenance tools

| Task | Command |
|---|---|
| Rebuild the database seed after changing content in `frontend/src/data` | `node tools/generate-seed.mjs` |
| Rebuild the PDF guides | `node tools/export-guide-assets.mjs` then `pip install reportlab cairosvg` then `python3 tools/build_guide_pdfs.py` |
| Run a production build of the site | `cd frontend && npm run build` |

The seed loads once. Changing `data.sql` does not change a database that already has the content. Use the admin area to edit live content.

---

## 13. Troubleshooting

| Problem | Cause and fix |
|---|---|
| `JWT_SECRET is missing or too short` | Set `JWT_SECRET` (32+ characters) in the same terminal before `mvn spring-boot:run` |
| `Access denied for user 'disasterready'@'localhost'` | The password differs from the one in MySQL. Reset it with `ALTER USER 'disasterready'@'localhost' IDENTIFIED BY '...';`, test with `mysql -u disasterready -p`, and use single quotes in PowerShell |
| `Communications link failure` / connection refused | MySQL is not running, or `DB_URL` has the wrong host or port |
| `corsConfigurationSource ... found 2` at start-up | Use the latest `SecurityConfig.java` (the CORS bean is marked `@Primary` and qualified), then run `mvn clean spring-boot:run` |
| Yellow "server is not reachable" note on pages | The backend is not running, `VITE_API_URL` is wrong, or CORS does not allow your site address. Check `http://localhost:8080/api/health`, then restart `npm run dev` after editing `.env` |
| Browser console shows a CORS error | `CORS_ALLOWED_ORIGINS` must match the exact address in your browser |
| A blank page at `localhost:8080` | Normal. That is the API. The website is on port 5173 |
| A blank page at `localhost:5173` | Press F12 and read the Console. The site shows an error box with the message if it crashes. Clear the cache with `Remove-Item -Recurse -Force node_modules\.vite` and restart `npm run dev` |
| Cannot sign in as administrator | `ADMIN_EMAIL` and `ADMIN_PASSWORD` were not set when the backend started. Set them (password: 8 to 72 characters with a letter and a number) and restart the backend |
| `Too many failed sign-in attempts` | Wait 15 minutes or restart the backend |
| Port 8080 or 5173 already in use | Stop the other program, or set `PORT` for the backend. If you move the backend, update `VITE_API_URL` and `CORS_ALLOWED_ORIGINS` to match |
| `mvn` or `node` not recognised | Install it and open a **new** terminal window |

---

## 14. Known limits

- The backend (Java) has only been checked by reading, against a real database and by running its pure logic. On your machine, `mvn clean verify` is the first full compile and test run. Report any failure.
- No cartoon reference image was supplied, so the illustrations were designed from the written description.
- Safety content has not had an expert review.
- District names follow commonly published lists and districts do change. Hazard information is shown at **state level only**. No district-level hazard data is included or invented.
- Step-by-step illustrated demonstrations exist for earthquakes and building fires. Other guides use a scene illustration with numbered steps.
- The login limit is kept in server memory, so it resets on restart and is per server.
- The Safety Guide page, site search and the Learn & Play list use built-in content, not the API.
- A responsive, screen-reader and colour-contrast audit in real browsers still needs doing.

---

## 15. Sources

Safety guidance in this project is based on and links to:

- National Disaster Management Authority (NDMA): https://ndma.gov.in/
- SACHET official alerts: https://sachet.ndma.gov.in/
- National Institute of Disaster Management (NIDM): https://nidm.gov.in/
- India Meteorological Department (IMD): https://mausam.imd.gov.in/
- Emergency Response Support System, India (112): https://112.gov.in/

Awareness days: International Day for Disaster Risk Reduction (13 October), World Tsunami Awareness Day (5 November), World Environment Day (5 June), World First Aid Day (second Saturday of September). Verify dates against the United Nations and IFRC pages before publishing.

**Youth Red Cross message:** young people can lead disaster awareness. Learn the basics, share them with family and classmates, practise drills, and help your community stay prepared.