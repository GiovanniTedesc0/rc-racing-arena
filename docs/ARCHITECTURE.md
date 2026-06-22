# RC Racing Arena — Software Architecture

> Temporary project name · Entertainment business starting in Bari, Italy

## Executive summary

RC Racing Arena is a **physical-digital hybrid**: customers drive **real RC cars** on a **real track** from **professional simulator cockpits**, viewing live onboard camera feeds. The software ecosystem must support **booking**, **session orchestration**, **lap timing**, **leaderboards**, **driver profiles**, **achievements**, **replays**, and **monthly championships** — with a path to **mobile app** and **QR login**.

---

## 1. MVP architecture (high level)

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                              │
│  Landing (Next.js) · Booking web · Arena kiosk · Mobile (P2)   │
│  QR check-in · Live scoreboard display · Admin dashboard         │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTPS / WSS
┌────────────────────────────▼────────────────────────────────────┐
│                      API GATEWAY (BFF)                             │
│  Next.js Route Handlers OR NestJS/Fastify API                      │
│  Auth · Rate limit · REST + WebSocket                              │
└─────┬──────────────┬──────────────┬──────────────┬────────────────┘
      │              │              │              │
┌─────▼─────┐ ┌──────▼──────┐ ┌─────▼─────┐ ┌──────▼──────┐
│ Identity  │ │  Booking    │ │  Session  │ │  Ranking    │
│ Service   │ │  Service    │ │  Service  │ │  Service    │
└─────┬─────┘ └──────┬──────┘ └─────┬─────┘ └──────┬──────┘
      │              │              │              │
      └──────────────┴──────┬───────┴──────────────┘
                            │
              ┌─────────────▼─────────────┐
              │   PostgreSQL (primary)     │
              │   Redis (cache + pub/sub)  │
              │   S3/R2 (replays, media)   │
              └─────────────┬─────────────┘
                            │
              ┌─────────────▼─────────────┐
              │   TRACK EDGE (on-prem)    │
              │   Timing bridge · Video   │
              │   RC telemetry ingest     │
              └───────────────────────────┘
```

### MVP scope (Phase 1 — weeks 1–12)

| Module | MVP | Post-MVP |
|--------|-----|----------|
| User accounts + auth | Email/password + magic link | OAuth, QR login |
| Booking | Web slots, Stripe deposit | Memberships, packages |
| Session management | Manual start/stop + lap import | Full automation |
| Leaderboard | Daily + monthly static | Live WebSocket board |
| Lap timing | Manual or transponder CSV | Real-time transponder |
| Driver profiles | Basic stats | ELO, streaks |
| Achievements | 5–10 badges | Full gamification |
| Replays | Metadata only | Video clips S3 |
| Mobile app | — | React Native / PWA |
| QR login | — | Arena kiosk flow |
| Digital scoreboard | Static demo / admin push | Live sync |

---

## 2. Recommended tech stack

### Frontend
| Layer | Choice | Why |
|-------|--------|-----|
| Marketing / booking | **Next.js 15** (App Router) | SEO, SSR, API routes, one repo |
| UI | **Tailwind CSS 4** + **shadcn/ui** | Premium dark theme, fast iteration |
| Motion | **Framer Motion** | Hero, conversions |
| Arena scoreboard | **Next.js** full-screen route or **Electron** kiosk | Simple deploy |
| Mobile (Phase 2) | **Expo / React Native** or **PWA** | Shared TS types with web |

### Backend
| Layer | Choice | Why |
|-------|--------|-----|
| API | **Next.js Route Handlers** (MVP) → **NestJS** (scale) | Start fast, migrate when needed |
| Auth | **Clerk** or **Supabase Auth** (MVP) | QR + email without building auth |
| Database | **PostgreSQL** (Supabase or Neon) | Relational fit for bookings + laps |
| Cache / realtime | **Redis** (Upstash) | Leaderboard pub/sub, sessions |
| Files | **Cloudflare R2** or **S3** | Replay metadata, clips, exports |
| Payments | **Stripe** | Deposits, memberships, events |
| Email | **Resend** | Confirmations, waitlist |
| Analytics | **PostHog** | Funnel, retention |

### Track edge (on-premise at arena)
| Component | Choice |
|-----------|--------|
| Lap timing | Arduino/ESP32 + IR transponder OR commercial RC timing |
| Video | IP cameras → **MediaMTX** or **WebRTC** bridge |
| RC telemetry | Custom ESP32-CAM per car (ID, battery, signal) |
| Local bridge | **Node.js** or **Python** service posting to API |

---

## 3. Database schema (core entities)

```sql
-- USERS & AUTH
users (
  id UUID PK,
  email TEXT UNIQUE NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  role ENUM('customer','staff','admin') DEFAULT 'customer',
  founding_member BOOLEAN DEFAULT false,
  qr_token TEXT UNIQUE,          -- for arena QR login
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ
)

driver_profiles (
  user_id UUID PK FK users,
  handle TEXT UNIQUE,
  elo_rating INT DEFAULT 1000,
  total_sessions INT DEFAULT 0,
  best_lap_ms INT,
  favorite_car_id UUID FK,
  bio TEXT
)

-- BOOKING
bookings (
  id UUID PK,
  user_id UUID FK users,
  type ENUM('session','event','membership','tournament'),
  status ENUM('pending','confirmed','checked_in','completed','cancelled'),
  slot_start TIMESTAMPTZ,
  slot_end TIMESTAMPTZ,
  station_ids UUID[],            -- assigned cockpits
  party_size INT,
  amount_cents INT,
  stripe_payment_id TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ
)

-- ARENA ASSETS
stations (
  id UUID PK,
  label TEXT,                    -- "Cockpit 01"
  status ENUM('available','occupied','maintenance'),
  camera_stream_url TEXT
)

rc_cars (
  id UUID PK,
  identifier TEXT UNIQUE,        -- physical ID on car
  name TEXT,
  model TEXT,
  camera_device_id TEXT,
  telemetry_device_id TEXT,
  status ENUM('ready','racing','charging','repair')
)

-- SESSIONS & TIMING
sessions (
  id UUID PK,
  booking_id UUID FK bookings,
  started_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  mode ENUM('practice','qualifying','race','team'),
  track_config JSONB
)

session_participants (
  id UUID PK,
  session_id UUID FK,
  user_id UUID FK,
  station_id UUID FK,
  rc_car_id UUID FK,
  position INT,
  best_lap_ms INT,
  total_laps INT,
  dnf BOOLEAN DEFAULT false
)

laps (
  id UUID PK,
  session_id UUID FK,
  participant_id UUID FK,
  lap_number INT,
  lap_time_ms INT NOT NULL,
  sector_1_ms INT,
  sector_2_ms INT,
  sector_3_ms INT,
  recorded_at TIMESTAMPTZ,
  valid BOOLEAN DEFAULT true
)

-- COMPETITION & GAMIFICATION
leaderboards (
  id UUID PK,
  scope ENUM('daily','weekly','monthly','all_time','event'),
  period_start DATE,
  period_end DATE,
  is_active BOOLEAN
)

leaderboard_entries (
  id UUID PK,
  leaderboard_id UUID FK,
  user_id UUID FK,
  best_lap_ms INT,
  points INT,
  rank INT,
  updated_at TIMESTAMPTZ,
  UNIQUE(leaderboard_id, user_id)
)

achievements (
  id UUID PK,
  code TEXT UNIQUE,
  title TEXT,
  description TEXT,
  icon TEXT,
  criteria JSONB
)

user_achievements (
  user_id UUID FK,
  achievement_id UUID FK,
  unlocked_at TIMESTAMPTZ,
  PRIMARY KEY (user_id, achievement_id)
)

tournaments (
  id UUID PK,
  name TEXT,
  starts_at TIMESTAMPTZ,
  ends_at TIMESTAMPTZ,
  format ENUM('time_trial','elimination','team'),
  status ENUM('draft','open','live','finished')
)

replays (
  id UUID PK,
  session_id UUID FK,
  participant_id UUID FK,
  storage_key TEXT,
  duration_sec INT,
  thumbnail_key TEXT,
  created_at TIMESTAMPTZ
)
```

---

## 4. API design (REST + WebSocket)

Base URL: `https://api.rcracing.it/v1` (future) · MVP: `/api/*` on Next.js

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Email signup |
| POST | `/auth/login` | Session cookie / JWT |
| POST | `/auth/magic-link` | Passwordless |
| GET | `/auth/me` | Current user + profile |
| POST | `/auth/qr/exchange` | Exchange QR token → session (arena) |

### Booking
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/bookings/slots?date=` | Available slots |
| POST | `/bookings` | Create booking + Stripe |
| GET | `/bookings/:id` | Detail |
| PATCH | `/bookings/:id/cancel` | Cancel |
| POST | `/bookings/:id/check-in` | Staff QR check-in |

### Sessions
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/sessions` | Start session (staff) |
| POST | `/sessions/:id/end` | End session |
| POST | `/sessions/:id/laps` | Ingest lap (edge bridge) |
| GET | `/sessions/:id/live` | Live state |

### Rankings & profiles
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/leaderboards/current` | Active monthly board |
| GET | `/leaderboards/:id/entries` | Paginated ranks |
| GET | `/drivers/:handle` | Public profile + stats |
| GET | `/drivers/:handle/laps` | Lap history |
| GET | `/achievements` | Catalog |
| GET | `/users/me/achievements` | Unlocked badges |

### WebSocket channels
- `leaderboard:monthly` — live rank updates
- `session:{id}` — lap events, session state
- `scoreboard:arena` — digital display feed

---

## 5. Microservices suggestions (post-MVP)

Start as **modular monolith** in one repo; split when traffic or team grows:

| Service | Responsibility | Split trigger |
|---------|----------------|---------------|
| **identity-svc** | Auth, profiles, QR | SSO, multi-venue |
| **booking-svc** | Slots, payments, events | High booking volume |
| **session-svc** | Run sessions, timing ingest | Real-time complexity |
| **ranking-svc** | Leaderboards, ELO, achievements | Compute-heavy |
| **media-svc** | Replays, clips, CDN | Storage costs |
| **notify-svc** | Email, SMS, push | Multi-channel |
| **edge-bridge** | On-prem timing + video | Always separate |

Message bus (later): **Redis Streams** or **NATS** for lap events.

---

## 6. Roadmap: MVP → commercial launch

| Phase | Timeline | Deliverables |
|-------|----------|--------------|
| **0 · Validation** | Weeks 1–4 | Landing + waitlist, 10 lido/arcade interviews, hardware POC (1 car + 1 cockpit + camera) |
| **1 · MVP Software** | Weeks 5–12 | Auth, booking, manual sessions, lap entry, monthly leaderboard, admin panel |
| **2 · Arena Alpha** | Weeks 13–20 | 4–6 stations, transponder timing, live scoreboard, Stripe, first paying customers |
| **3 · Beta Launch Bari** | Weeks 21–28 | 6+ stations, achievements, tournaments, founding members, event packages |
| **4 · Commercial** | Months 7–12 | Memberships, replay storage, mobile PWA, QR login, second track layout, corporate sales |

---

## 7. Risks & mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Video latency too high | Breaks immersion | Low-latency cameras, wired network, edge encoding, <100ms target |
| RC reliability / crashes | Downtime, cost | Spare cars, modular parts, staff marshal, insurance |
| Low repeat rate | Revenue gap | Leaderboards, monthly championship, membership, skill progression |
| Seasonality (non-summer) | Cash flow | Corporate events, esports nights, tourist + local mix |
| Software over-build pre-launch | Delay, waste | Modular monolith, manual ops in MVP, automate after first 100 sessions |
| Regulatory / venue | Blockers | SCIA, assicurazione RC, waivers, minor policies |
| Competition copies concept | Market share | First mover Bari, community + data moat (profiles, tournaments) |

---

## 8. Monetization opportunities

| Stream | Model | Notes |
|--------|-------|-------|
| Session play | €15–35 / 15–20 min | Core revenue |
| Race packages | €25–50 / person | Groups, tourists |
| Birthday events | €200–500 flat | 8–15 kids + podium |
| Corporate | €500–2.000 | Team building, branding |
| Monthly membership | €49–79 / month | 4–8 sessions included |
| Tournament entry | €10–20 | Prize pool / swag |
| Founding member | One-time €99–149 | Early access + perks |
| Merch & digital | Add-on | Trofei, skin profilo, replay download |
| Sponsorship | B2B | Logo on scoreboard, named championships |

---

## 9. Mobile app concept (Phase 2)

- **Home**: next booking, rank, notifications
- **Book**: calendar, packages, pay
- **Profile**: stats, achievements, lap history
- **Leaderboard**: monthly + friends
- **QR**: arena check-in, station assignment
- **Replays**: watch/share best laps

Tech: Expo + shared API types; push via FCM.

---

## 10. QR code login flow

1. User opens app / email link → shows personal QR
2. Kiosk at arena scans QR → `POST /auth/qr/exchange`
3. Server validates token, binds session to station
4. Lap times auto-attach to user profile

MVP fallback: staff assigns user to station from admin panel.

---

*Document version 1.0 · RC Racing Arena · Bari 2026*
