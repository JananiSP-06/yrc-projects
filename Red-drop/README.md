# Red Drop: Voluntary Blood Donor Network

> *Volunteers for a Better World – Spreading Kindness, Inspiring Change.*
> A Youth Red Cross (YRC) activity project.

Red Drop is a website that helps people who need blood find volunteers who are willing to give it, **without
exposing the donors' personal information**. Donors appear only as a code, a blood group, a place they typed
and an availability status. Names and contact details stay on the server until a donor says yes to a request.

---

## Table of contents

1. [What the application does](#1-what-the-application-does)
2. [Who uses it and what they can do](#2-who-uses-it-and-what-they-can-do)
3. [The complete workflow](#3-the-complete-workflow)
4. [Privacy model](#4-privacy-model)
5. [Tech stack](#5-tech-stack)
6. [Project structure](#6-project-structure)
7. [Running it for the first time](#7-running-it-for-the-first-time)
8. [Configuration](#8-configuration)
9. [Data model](#9-data-model)
10. [API reference](#10-api-reference)
11. [Deployment](#11-deployment)
12. [Known limitations and next steps](#12-known-limitations-and-next-steps)

---

## 1. What the application does

Finding blood in an emergency usually means long chains of phone calls and forwarded messages, and donors who
share their number publicly get flooded with requests. Red Drop gives both sides a better path:

- **Donors** register once, say where they are and when they are free, and stay anonymous.
- **People who need blood** search by blood group and place, send a request, and follow its progress.
- **Emergency requests** are posted to a public board and counted against the donors who could help.
- **Organisers (admins)** announce donation camps and watch the numbers.
- **Everyone** can learn which blood groups are compatible and which myths about donating are false.

**The unique touch** is the donor availability system. A donor's status is worked out by the server
(`AVAILABLE`, `RESTING` or `PAUSED`), so only willing, eligible donors show up in searches, and nobody can browse
names or phone numbers.

### Features at a glance

| Feature | Where |
|---------|-------|
| Voluntary donor registration | `/donate` |
| Blood group based donor discovery (with compatible groups and typed location) | `/find` |
| Donor availability management (switch on or off, 90-day rest rule) | `/donate` |
| Asking a donor to donate, and tracking the answer | `/find`, `/track` |
| Emergency blood requirement requests and a public board | `/emergency` |
| Blood donation camp announcements (posted by the admin) with reminders | `/camps`, `/admin` |
| Blood donation awareness (compatibility explorer, myth or fact cards) | `/learn` |
| Admin dashboard with statistics | `/admin` |

---

## 2. Who uses it and what they can do

There are no user accounts. Each role is recognised by what it holds.

### Visitor or requester (anyone)
- Search donors by blood group and an optional typed location.
- Include compatible groups (for example O- donors for any patient) and hide unavailable donors.
- Ask a donor to donate by giving a name, a phone or email and an optional message. Receive a **tracking code**.
- Follow every request on the Track page. See the donor's contact **after** they accept.
- Post an emergency request and press **I can help** on other people's requests.
- Browse camps and switch reminders on or off.
- Use the Learn page.

### Donor
- Register with name and contact (private), blood group, location text, last donation date and availability.
- See a live preview of the exact public card others will see.
- Switch availability on or off. After a recorded donation the app shows **Resting** for 90 days.
- Read incoming requests and **Accept** or **Decline** them. Accepting shares contact details both ways.
- Return later on the same browser and carry on, or press **Not you? Forget this device**.

### Admin
- Sign in at `/admin` with the admin password.
- See statistics: donors (total, available, resting, paused, by blood group), emergency requests (open, closed,
  alerts sent, offers received), requests to donors (accepted, declined, waiting) and camps.
- Add and delete donation camps. They appear on the public Camps page immediately.
- Close fulfilled emergency requests so they leave the public board.
- The admin sees **totals only**, never donor names or contacts.

---

## 3. The complete workflow

### 3.1 Donor journey

1. Open **Donate** and fill the form: name, phone or email, blood group, location text, last donated (optional)
   and the availability switch.
2. The **What others see** card updates as you type. It shows only the code, blood group, location, last donation
   and status.
3. Press **Save my profile**. The server creates a donor code such as `RD-4821` and a private token. The token is
   kept in this browser only.
4. The donor now appears in searches while their status is `AVAILABLE`.
5. When someone asks them to donate, the request appears under **Requests for you** (name and message, no contact).
6. **Accept** shares both contacts. **Decline** closes the request. The donor can pause availability at any time.

### 3.2 Requester journey

1. Open **Find a donor**, choose the blood group the patient needs, and optionally type a place.
2. Press **Ask to donate** on a card and enter a name, a phone or email and a short message.
3. The app shows a **tracking code** and saves it in the browser.
4. Open **Track request** to see the status:
   - **Waiting for the donor**: nothing to do yet. Press **Refresh status** later.
   - **Accepted**: the donor's contact is shown.
   - **Declined**: the page suggests finding another donor.
5. A tracking code can be typed in on another device to follow the same request.

### 3.3 Emergency journey

1. Open **Emergency** and fill: blood group, units (1 to 10), hospital and location, urgency and a short note.
2. On **Alert donors**, the server counts the available donors whose group can give to the requested group and
   stores that number as "donors alerted". The request appears on the **Open requests** board.
3. Visitors who can help press **I can help**, which increases the offers counter.
4. The admin closes the request when it is fulfilled and it leaves the public board.

> Sending real email or SMS to the alerted donors is a ready-made extension point in the code
> (see [section 12](#12-known-limitations-and-next-steps)). Today the count and the board are the alert.

### 3.4 Admin journey

1. Open `/admin` and sign in.
2. Read the dashboard numbers and the donors-by-blood-group chart.
3. Fill **Announce a donation camp** (title, location text, date, time) and press **Add camp**.
4. Delete camps that are cancelled. Mark emergency requests **fulfilled**.

### 3.5 What happens behind a request

```mermaid
sequenceDiagram
    participant R as Requester
    participant S as Red Drop server
    participant D as Donor
    R->>S: Search (blood group, location)
    S-->>R: Donor codes only (no names, no contacts)
    R->>S: Ask donor (name, contact, message)
    S-->>R: Tracking code
    D->>S: Open Donate page
    S-->>D: Request (name and message, no contact)
    D->>S: Accept
    S-->>D: Requester contact
    R->>S: Track page
    S-->>R: Accepted, plus donor contact
```

### 3.6 States

**Donor status** (calculated by the server every time it is read):

| Status | Meaning |
|--------|---------|
| `AVAILABLE` | Switched on and more than 90 days since the last donation (or never donated). Appears in searches. |
| `RESTING` | Switched on but donated less than 90 days ago. Hidden by default, cannot be asked. |
| `PAUSED` | The donor switched availability off. Hidden by default, cannot be asked. |

**Request to a donor:** `PENDING` then `ACCEPTED` or `DECLINED`.

**Emergency request:** open, then closed by the admin (`fulfilled`).

---

## 4. Privacy model

| Information | Who can see it |
|-------------|----------------|
| Donor code, blood group, typed location, status, last donation date | Everyone |
| Donor name and contact | Stored on the server. Shown to a requester **only after that donor accepts** their request |
| Requester name and message | The donor they asked |
| Requester contact | The donor, **only after accepting** |
| Donor private token | The donor's browser only. Required to edit the profile and read requests |
| Admin statistics | Admin only, totals only |

Other protections:
- Locations are free text. The donor form tells donors to type a locality or landmark, not a home address.
- A donor who pauses availability disappears from searches immediately.
- Only `AVAILABLE` donors can be asked. Asking a resting or paused donor returns a 409 error.
- Tracking codes are random, so another person cannot easily guess someone's request.

---

## 5. Tech stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | User interface |
| React Router 6 | Separate pages (`/donate`, `/find`, `/admin`, ...) |
| Vite 5 | Dev server and production build |
| Plain CSS | Custom chunky outlined design, light and dark mode, responsive layout |
| Fredoka and Nunito (Google Fonts) | Typography |
| `fetch` and `localStorage` | API calls, and remembering the donor token, tracking codes and reminders |

### Backend
| Technology | Purpose |
|------------|---------|
| Java 17 | Language |
| Spring Boot 3.3 (Web, Data JPA, Validation) | REST API, persistence, input validation |
| Hibernate / JPA | Object-relational mapping, tables created automatically |
| H2 (file database) | Zero-setup local database |
| PostgreSQL driver | Production database |
| Lombok | Less boilerplate in entities |
| Maven | Build tool |

### Delivery
| Technology | Purpose |
|------------|---------|
| Docker (multi-stage) | One image with the app inside, or a backend-only image |
| Render | Hosts the backend (or the whole app) |
| Vercel | Hosts the frontend when it is deployed separately |

---

## 6. Project structure

```
red-drop/
├── README.md
├── DEPLOY.md                     all-in-one deployment notes
├── Dockerfile                    builds frontend + backend into ONE image
├── render.yaml                   Render blueprint
├── backend/
│   ├── pom.xml
│   ├── Dockerfile                backend-only image
│   └── src/main/
│       ├── resources/application.properties
│       └── java/org/yrc/reddrop/
│           ├── RedDropApplication.java
│           ├── config/           WebConfig, AdminAuthInterceptor, DataSeeder
│           ├── model/            Donor, ContactAsk, BloodRequest, Camp
│           ├── repo/             Spring Data repositories
│           ├── service/          DonorService, AdminService
│           ├── util/             BloodGroups (compatibility rules)
│           └── web/              DonorController, BloodRequestController,
│                                 CampController, AdminController, Dtos
└── frontend/
    ├── package.json
    ├── vite.config.js            dev proxy: /api -> http://localhost:8080
    ├── vercel.json               rewrites for Vercel
    └── src/
        ├── main.jsx, App.jsx     routes
        ├── api.js                every backend call
        ├── hooks.js, utils.js, constants.js, styles.css
        ├── components/           Layout, Chips, Switch, DonorCard
        └── pages/                Home, Donate, Find, Emergency,
                                  Camps, Track, Learn, Admin
```

---

## 7. Running it for the first time

### 7.1 What to install

| Tool | Version | Check with |
|------|---------|-----------|
| Java JDK | 17 or newer | `java -version` |
| Maven | 3.9 or newer | `mvn -v` |
| Node.js (includes npm) | 18 or newer (20 recommended) | `node -v` |

No database needs installing. The backend creates its own.

### 7.2 Start the backend

Open a terminal in the project folder:

```bash
cd backend
mvn spring-boot:run
```

- The first run downloads libraries, so it takes a few minutes.
- Wait for a log line saying `Started RedDropApplication`.
- The server runs at **http://localhost:8080**.
- On first start it creates the database file `backend/data/reddrop.mv.db` and adds **sample data**: 10 donors,
  3 camps and 2 emergency requests.
- Quick check: open http://localhost:8080/api/camps. You should see the camps as JSON.

Leave this terminal running.

### 7.3 Start the frontend

Open a **second** terminal:

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**. Vite forwards every `/api` request to the backend on port 8080, so nothing else
needs configuring.

### 7.4 Try the whole flow (about 5 minutes)

Because a donor is remembered by the browser, use **two browser windows**: a normal window as the donor and a
private (incognito) window as the requester.

1. **Donor window:** go to **Donate**, register as, for example, blood group `B+`, location `Green Park`. Note the
   code you receive.
2. **Requester window:** go to **Find a donor**, choose `B+`, and press **Ask to donate** on your donor's card.
   Fill in a name and a contact. Note the **tracking code**.
3. **Donor window:** refresh **Donate**. Under **Requests for you**, press **Accept**.
4. **Requester window:** open **Track request**, press **Refresh status**. It now shows **Accepted** and the donor's
   contact.
5. Go to **Emergency**, post a request, and watch the "donors alerted" count and the board.
6. Open **http://localhost:5173/admin**, sign in with the default password `admin123`, and look at the dashboard.
   Add a camp, then check it on the **Camps** page.

### 7.5 Change the admin password

```bash
# macOS / Linux
REDDROP_ADMIN_PASSWORD=my-strong-password mvn spring-boot:run

# Windows PowerShell
$env:REDDROP_ADMIN_PASSWORD="my-strong-password"; mvn spring-boot:run
```

### 7.6 Reset all data

Stop the backend, delete the folder `backend/data/`, and start it again. The sample data returns.

### 7.7 Build for production

```bash
cd frontend && npm run build        # output in frontend/dist
cd ../backend && mvn package        # jar in backend/target
```

### 7.8 Troubleshooting

| Problem | Fix |
|---------|-----|
| `mvn` or `java` not found | Install the JDK or Maven and reopen the terminal |
| "release version 17 not supported" | Your Java is older than 17. Install JDK 17+ |
| Port 8080 already in use | Start with `PORT=9090 mvn spring-boot:run` and change the `proxy` target in `frontend/vite.config.js` |
| Pages load but donors or camps are empty, or you see errors | The backend is not running. Start it first |
| Database or column errors after updating the code | Delete `backend/data/` and restart |
| `/admin` says wrong password | Use the password you set. The default is `admin123` |
| Donor profile "lost" | The private token lives in the browser. A different browser, private window or cleared data means a new device. Register again |

---

## 8. Configuration

All settings are in `backend/src/main/resources/application.properties` and can be overridden with environment
variables.

| Variable | Purpose | Default |
|----------|---------|---------|
| `PORT` | Server port | `8080` |
| `REDDROP_ADMIN_PASSWORD` | Password for `/admin` (**change it**) | `admin123` |
| `SEED_DEMO_DATA` | Add sample data on first start | `true` |
| `DB_URL`, `DB_USER`, `DB_PASSWORD` | Database connection. Unset means the local H2 file | H2 file |
| `ALLOWED_ORIGIN` | Browser origin allowed when the frontend is on another domain | `http://localhost:5173` |
| `VITE_API_URL` (frontend) | Call the backend directly instead of through the proxy or rewrite | empty |

---

## 9. Data model

| Table (entity) | Main fields |
|----------------|-------------|
| **Donor** | `code`, `fullName` (private), `contact` (private), `bloodGroup`, `location`, `available`, `lastDonated`, `manageToken` (private) |
| **ContactAsk** | `trackingCode`, `donor`, `requesterName`, `requesterContact`, `message` (max 140), `status` (`PENDING`, `ACCEPTED`, `DECLINED`), `createdAt` |
| **BloodRequest** | `bloodGroup`, `units`, `location`, `urgency`, `note`, `alerted`, `offers`, `fulfilled`, `createdAt` |
| **Camp** | `title`, `location`, `campDate`, `timeRange` |

Validation highlights: blood group must be `A`, `B`, `AB` or `O` with `+` or `-`. Units are 1 to 10. Name up to 60
characters, contact up to 80, donor location up to 120, emergency and camp locations up to 200. The last donation
date cannot be in the future, and camp dates cannot be in the past.

Compatibility (who can give to whom) is defined once in `util/BloodGroups.java`.

---

## 10. API reference

Base path `/api`. Errors use standard HTTP codes with a short message.

### Donors and requests to donors
| Method | Path | Notes |
|--------|------|-------|
| POST | `/donors` | Register. Returns the public profile and the private `manageToken` |
| GET | `/donors/search?group=O%2B&location=&compatible=true&availableOnly=true` | Location is a case-insensitive "contains" match |
| GET | `/donors/{code}` | Public profile |
| PATCH | `/donors/{code}` | Header `X-Donor-Token`. Change availability, last donation, location |
| POST | `/donors/{code}/asks` | Ask a donor. Returns `trackingCode`. 409 if the donor is not available |
| GET | `/donors/{code}/asks` | Header `X-Donor-Token`. The donor's incoming requests |
| PUT | `/donors/{code}/asks/{id}?status=ACCEPTED` or `DECLINED` | Header `X-Donor-Token` |
| GET | `/track/{trackingCode}` | Requester's view. Donor contact only if accepted |

### Emergency requests and camps
| Method | Path | Notes |
|--------|------|-------|
| GET | `/requests` | Latest open requests |
| POST | `/requests` | Create. Returns how many willing donors were alerted |
| POST | `/requests/{id}/offers` | "I can help" |
| GET | `/camps` | Upcoming camps |

### Admin (header `X-Admin-Key: <password>`)
| Method | Path | Notes |
|--------|------|-------|
| GET | `/admin/stats` | Dashboard numbers |
| GET, POST | `/admin/camps` | List all, add one |
| DELETE | `/admin/camps/{id}` | Remove a camp |
| GET | `/admin/requests` | Latest 50 emergency requests |
| PUT | `/admin/requests/{id}/fulfilled` | Close a request |

---

## 11. Deployment

The app can be deployed two ways:

1. **All in one container.** The root `Dockerfile` builds the React app and the Spring Boot jar into a single
   image. Host it on any Docker platform such as Render. No CORS settings are needed. See `DEPLOY.md`.
2. **Split.** Backend on Render (using `backend/Dockerfile` and `render.yaml`) and frontend on Vercel (root
   directory `frontend`). Put your Render address in `frontend/vercel.json`, which forwards `/api` calls and
   keeps page links working after a refresh.

Important for either route:
- On free hosting the server's files are erased on restart, so the built-in H2 data **resets**. For permanent
  data set `DB_URL`, `DB_USER` and `DB_PASSWORD` for a PostgreSQL database.
- Free web services sleep when idle and take about a minute to wake up. Open the site a few minutes before a demo.
- Always set `REDDROP_ADMIN_PASSWORD`, serve the site over https, and set `SEED_DEMO_DATA=false` for a real launch.

---

## 12. Known limitations and next steps

| Limitation | Suggested improvement |
|------------|-----------------------|
| No real notifications. Donors see requests when they open the Donate page | Add email or SMS in the `Hook:` comments in `DonorService.ask`, `DonorService.decide` and `BloodRequestController.create` |
| Donors are identified by a token stored in the browser, so losing it means losing access | Add optional login (email one-time code) |
| Admin uses one shared password | Spring Security with hashed admin accounts |
| Donor tokens are stored as plain text | Store a hash |
| No rate limiting or CAPTCHA on public forms | Add both before going public |
| Admin cannot edit a camp, only add and delete | Add an edit form |
| The 90-day rest period is a general guide | Final eligibility is always decided by the blood bank. Make the period configurable |
| Sample data is for demonstration | Set `SEED_DEMO_DATA=false` |

---

*Built for a Youth Red Cross activity. If someone needs blood urgently, always contact the hospital blood bank or
ambulance service first.*