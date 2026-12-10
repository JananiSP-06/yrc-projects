# FinWise: Financial Literacy for Young Adults

An interactive, educational website for a Youth Red Cross (YRC) awareness activity. It teaches college students, young adults and first-time earners to budget, save, understand loans and spot UPI fraud, using calculators, a simulator, quizzes and a 30-day challenge.

This is an **awareness and education tool**, not a banking or investment platform. It gives no personal financial advice and must never be used to enter PINs, OTPs or bank details.

---

## 1. Features

| Page | What it offers |
|---|---|
| **Home** | Welcome section, a UPI statistic with its source link, module cards |
| **Learn** | Short tap-to-open cards: budgeting, saving, loans and interest, banking and digital payments |
| **Calculators** | Monthly budget (with pie chart), savings goal, loan and EMI, needs vs wants analyser |
| **Simulator** | "Manage Your Monthly Money": two scenarios, five unexpected events, score out of 100 |
| **Quiz** | 15 questions, 5 categories, 3 levels, instant feedback, progress bar, retake |
| **Spot the scam** | Five fictional UPI situations, nine UPI safety lessons, 1930 helpline and cybercrime.gov.in |
| **30-day challenge** | Daily tasks with checkboxes, progress bar and badges |
| **My score** | Overall awareness score, badges, community participation figures |
| **Resources** | FAQs, glossary, official links, downloadable UPI safety poster (SVG) |

All pages are open from the menu at any time. There is no forced order.

---

## 2. Tech stack

**Frontend** (`frontend/`)
- React 18.3.1 and TypeScript 5.6
- Vite 5.4 (dev server and build)
- Tailwind CSS 3.4
- Lucide React (icons) and Recharts (budget pie chart)

**Backend** (`backend/`, optional)
- Java 17, Spring Boot 3.5 (Spring Web, Spring Data JPA)
- PostgreSQL (via `the PostgreSQL JDBC driver`)

**Design:** soft pastel palette (mint `#DFF3E4`, sky `#E5F1FF`, lavender `#EEE9FF`, pale yellow `#FFF4D6`, off-white `#FAFBF9`, navy text `#263445`), rounded cards and buttons, light theme only.

---

## 3. Project structure

```
finwise/
  README.md
  frontend/
    index.html, package.json, vite.config.ts, tsconfig.json
    tailwind.config.js, postcss.config.js
    public/upi-safety-poster.svg       downloadable poster
    src/
      main.tsx, index.css
      App.tsx                          navigation, home page, footer
      ui.tsx                           shared helpers: rupee format, number input, score saving
      pages/
        Learn.tsx  Calculators.tsx  NeedsWants.tsx
        Simulator.tsx  Quiz.tsx  Scams.tsx
        Challenge.tsx  Journey.tsx  Community.tsx  Resources.tsx
  backend/
    pom.xml
    src/main/resources/application.properties
    src/main/java/org/finwise/
      Application.java  Result.java
      ResultRepository.java  ResultController.java
```

---

## 4. How it works

### Visitor workflow
1. Open the home page and read why money skills matter.
2. Learn the basics from the short cards.
3. Use the calculators on your own numbers.
4. Play the simulator and see your planning score.
5. Practise spotting UPI scams and read the safety lessons.
6. Take the quiz.
7. Work through the 30-day challenge over time.
8. Open **My score** to see your awareness score and badges.

### Calculations
- **Budget:** total spent = sum of categories; remaining = income minus spent; percentages are relative to income. Empty fields count as 0. Negative or non-numeric input shows a message.
- **Savings goal:** months = ceil((target − saved) ÷ monthly saving). Interest is ignored.
- **EMI:** `EMI = P × r × (1+r)^n / ((1+r)^n − 1)`, where r = annual rate ÷ 12 ÷ 100. A 0% rate uses P ÷ n. Total repayment = EMI × n.
- **Simulator score (100):** 40 if no shortfall, plus up to 30 for savings of at least 10% of income, plus up to 30 for an emergency fund of at least 10% of income.
- **Awareness score:** average of four results: full quiz, scam activity, simulator, challenge completion. A badge appears at 80% or above.

### Where data lives
- **In the browser (localStorage):** challenge ticks, best scores, a random participant ID.
- **In PostgreSQL (only if the backend runs):** each finished full quiz, scam activity and simulator run, stored with the random ID, activity name, score and time. No names, emails or financial details are collected.
- Only a quiz taken with **both filters on "All"** counts towards the awareness score and is sent to the backend.

---

## 5. Run it for the first time

### Prerequisites
| Need | Version | Check |
|---|---|---|
| Node.js | 18 or newer | `node -v` |
| Java | 17 or newer | `java -version` |
| Maven | 3.8 or newer | `mvn -v` |
| PostgreSQL | any recent version, running, with an empty database named `finwise` (`createdb finwise`) | `psql --version` |

Java, Maven and PostgreSQL are only needed for the optional backend.

### Step 1: Start the frontend (required)
```bash
cd finwise/frontend
npm install
npm run dev
```
Open **http://localhost:5173**. Every activity works from here.

### Step 2: Start the backend (optional, in a second terminal)
Make sure PostgreSQL is running first.

macOS or Linux:
```bash
cd finwise/backend
export DB_USER=postgres
export DB_PASSWORD=your_postgres_password
mvn spring-boot:run
```

Windows PowerShell:
```powershell
cd finwise\backend
$env:DB_USER="postgres"
$env:DB_PASSWORD="your_postgres_password"
mvn spring-boot:run
```

The server starts on **port 8080** and creates the `result` table by itself (`ddl-auto=update`). Keep both terminals open. Settings come from `DB_URL`, `DB_USER`, `DB_PASSWORD` and `PORT`, with local defaults in `application.properties`.

### Step 3: Check it works
1. Finish the scam activity at **Spot the scam**.
2. Open **My score**. The "Participation so far" panel should show at least 1 browser.

If the panel says "Participation figures are unavailable", the backend is not running or not on port 8080.

### Production build of the frontend
```bash
cd frontend
npm run build
```
This type-checks the code and writes static files to `frontend/dist`. In hosting, route `/api` to the Spring Boot server, because the `/api` proxy in `vite.config.ts` only works in development.

---

## 6. Backend API

| Method and path | Body | Result |
|---|---|---|
| `POST /api/results` | `{"participant":"abc123xyz9","activity":"quiz","score":80}` | 201 Created, or 400 if invalid |
| `GET /api/stats` | none | `{participants, activities:[{activity, attempts, average}]}` |

Validation: `participant` must match `[a-z0-9]{6,20}`, `activity` must be `quiz`, `scam` or `sim`, and `score` must be 0 to 100.

---

## 7. Customising the content

| To change | Edit |
|---|---|
| Learn cards | `topics` in `src/pages/Learn.tsx` |
| Quiz questions | `bank` in `src/pages/Quiz.tsx` (order per row: question, correct answer, two wrong answers, explanation; the three rows in each category are the Easy, Medium and Hard levels) |
| Scam situations and lessons | `cases` and `lessons` in `src/pages/Scams.tsx` |
| Simulator scenarios and events | `scenarios` and `events` in `src/pages/Simulator.tsx` |
| 30-day tasks | `tasks` in `src/pages/Challenge.tsx` |
| FAQs, glossary, links | `src/pages/Resources.tsx` |
| Poster | `public/upi-safety-poster.svg` |
| Needs vs wants items | `items` in `src/pages/NeedsWants.tsx` |
| Colours | Tailwind classes in the pages, and `src/index.css` |

---

## 8. Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| `npm install` fails | Node older than 18. Upgrade Node. |
| Blank page or red error in terminal | Run `npm run build` to see TypeScript errors, then fix or report them. |
| `mvn` fails with a database or connection error | PostgreSQL is not running, or `DB_USER` and `DB_PASSWORD` are wrong. |
| Port 8080 or 5173 already in use | Stop the other program, or change the port. |
| Participation panel shows "unavailable" | Backend not running, or the frontend was not started with `npm run dev` (the proxy is development only). |
| Progress disappeared | Browser data was cleared, or a different browser or device was used. |

---

## 9. Limitations and checks before the event

- The participation count is of **browsers**, not people. A shared laptop counts once and one person on two devices counts twice.
- The `/api` endpoints have no login, so anyone can submit made-up scores and anyone who can reach the server can read the totals. Treat figures as indicative.
- The home page statistic is NPCI's November 2026 UPI data as reported by The Statesman. Compare it with NPCI's own page, and update it if you want the latest month.
- Have the educational text and safety advice reviewed, and open every link on the Resources page, before the event.
- Calculators use simplified assumptions (EMI assumes a reducing balance and no fees; savings goal ignores interest). Results are illustrations, not advice.
- Not included yet: user accounts, cross-device progress, an admin dashboard, and rich illustrations.

---

## 10. Official resources used

- RBI financial education: https://www.rbi.org.in/financialeducation/Home.aspx
- National Centre for Financial Education: https://ncfe.org.in/
- National Cyber Crime Reporting Portal: https://cybercrime.gov.in/ (helpline **1930**)

---

## 11. Deploying on Render

The backend includes a `Dockerfile` for Render. Frontend: Static Site, root `frontend`, build `npm install && npm run build`, publish `dist`, plus a rewrite from `/api/*` to the backend's `/api/*`. Backend: Web Service, language Docker, root `backend`, environment variables `DB_URL` (JDBC format), `DB_USER`, `DB_PASSWORD`. Free Render Postgres databases expire after 30 days.
