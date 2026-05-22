

**DigitDrill**

Full Implementation Plan

**iOS Mental Math Training App**

Architecture  ·  Database Design  ·  Security  ·  Monetization

| Timeline | Target Platform | Tech Stack | Monetization |
| :---- | :---- | :---- | :---- |
| \~18 weeks to v1.0 | iOS (iPhone first) | React Native \+ Expo | Freemium \+ Ads |

# **1\. Executive Overview**

DigitDrill is a fast-paced iOS mental math training app targeting students, adults, and test-prep users. The product combines speed training, educational progression, and addictive gamification designed to feel native to the Apple ecosystem and keep users returning for daily 5-10 minute sessions.

## **Core objectives**

* Ship a polished, offline-first v1.0 within 18 weeks

* Support 12 operation types across multiple difficulty levels

* Drive daily habit formation through XP, streaks, achievements, and daily challenges

* Generate sustainable revenue via a freemium subscription model supplemented by ads

* Build a secure, scalable foundation that supports future cloud features and multiplayer

## **Recommended tech stack**

| Concern | Choice | Rationale |
| :---- | :---- | :---- |
| Framework | React Native \+ Expo | Fast iteration; RevenueCat, SQLite, notifications all have first-class support |
| Navigation | Expo Router | File-based routing, deep-link support out of the box |
| State | Zustand | Lightweight, no boilerplate, async-friendly |
| Local DB | Expo SQLite \+ SQLCipher | Full SQL, AES-256 encrypted at rest, offline-first |
| Charts | Victory Native | Well-maintained, gesture-aware charting library for React Native |
| IAP | RevenueCat | Handles StoreKit 2, receipt validation, entitlements cross-platform |
| Ads | Google AdMob (react-native-google-mobile-ads) | Highest fill rates in the education vertical |
| Backend (Ph.4) | Supabase | Postgres \+ auth \+ realtime \+ storage; generous free tier |
| Analytics | Mixpanel | Event-based, funnel analysis, retention cohorts |
| Crash reporting | Sentry | React Native SDK, source-maps, user breadcrumbs |

# **2\. Implementation Phases**

| Phase 1  —  Foundation & Core Gameplay  |  Weeks 1-6 |
| :---- |

The goal of Phase 1 is a fully playable, offline prototype covering all 12 operation types. No gamification yet \- just clean question flow, accurate scoring, and a local data layer.

### **Week 1-2: Project bootstrap**

* Expo project scaffold with TypeScript, ESLint, Prettier, Husky pre-commit hooks

* Expo Router tab navigation: Home, Practice, Stats, Settings

* Design token system: colors, spacing, typography mapped from brand guidelines

* SQLite database setup with SQLCipher encryption key derived from device ID \+ app secret

* CI pipeline: GitHub Actions running lint \+ unit tests on every PR

* Environment config: dev / staging / prod via expo-constants

### **Week 3-4: Question engine**

* QuestionGenerator module \- one generator class per operation type

* Difficulty config objects: { minDigits, maxDigits, allowNegatives, requiresCarry, ... }

* All 12 types: Add, Subtract, Multiply, Divide, Squares, Cubes, Sqrt, Exponents, PEMDAS, Fractions, Decimals, Percentages

* Mixed mode: weighted random sampling across user-selected types

* Answer validation with tolerance for approximate square roots

* Unit tests: 200+ cases covering edge cases and difficulty boundaries

### **Week 5-6: Core gameplay loop \+ session summary**

* Drill config screen: pick operations, difficulty, timed/untimed, question count

* Question screen: large number display, custom numeric keypad, submit

* Immediate feedback: animated correct/incorrect with optional explanation

* Session summary: accuracy %, correct/incorrect counts, avg response time, personal best

* Local persistence: write every session and answer to SQLite on completion

| Phase 1 Deliverable A testable build installable via Expo Go or TestFlight preview. All 12 operation types functional, difficulty levels working, sessions persisted locally, clean UI with brand design applied. |
| :---- |

| Phase 2  —  Gamification & Progress  |  Weeks 7-12 |
| :---- |

Phase 2 transforms the prototype into a habit-forming product. XP, levels, achievements, a statistics dashboard, and daily challenges are added \- along with the animations and feedback that make the app feel alive.

### **Week 7-8: XP, levels, streaks**

* XP engine: base XP per correct answer, speed multiplier (answer in \<3s \= 1.5x), streak bonus

* Level thresholds: level 1-50 with exponential XP curve; levels unlock harder drills and themes

* Streak system: daily streak (midnight reset), session streak (consecutive correct answers)

* Level-up animation: full-screen confetti \+ haptic pattern

* XP persisted in SQLite; computed on-device, no server dependency in Phase 2

### **Week 9-10: Achievements \+ daily challenge**

* Achievement definitions: 30 initial badges (50-correct streak, 7-day streak, perfect timed session, etc.)

* Achievement engine: event-driven, checks conditions after every session write

* Toast notification for newly earned badges with icon \+ label

* Daily challenge: deterministic seed from date produces reproducible question set for all users

* Push notifications via Expo Notifications: daily challenge reminder at user-configured time

### **Week 11-12: Statistics dashboard \+ polish**

* Stats home: accuracy by category (bar chart), avg solve time trend (line chart), streak calendar

* Strongest / weakest operations computed from rolling 30-day window

* Animation polish: spring physics on keypad, swipe-to-next-question gesture

* Haptics: UIImpactFeedbackGenerator patterns for correct, incorrect, level-up

* Accessibility: VoiceOver labels on all interactive elements, Dynamic Type support

| Phase 2 Deliverable Beta-ready build with full retention loop. XP, levels, achievements, daily challenges, and statistics dashboard all working. Ready for TestFlight beta with 50-100 testers. |
| :---- |

| Phase 3  —  Monetization & App Store Launch  |  Weeks 13-18 |
| :---- |

### **Week 13-14: Freemium split \+ RevenueCat**

* Entitlement gating: premium flag stored in RevenueCat, synced to local state on launch

* Free tier: basic drills only, 7-day stats history, ads between sessions

* Premium unlocks: all drill types, unlimited stats, custom drill builder, advanced analytics, themes, no ads, 2x daily challenge XP

* Paywall screen: feature comparison, prominent annual pricing, free trial option

* Pricing: $4.99/month  |  $29.99/year (saves 50%)  |  7-day free trial on annual plan

### **Week 15-16: Ads integration**

* Google AdMob: banner ads on Home \+ Stats screens for free users

* Interstitial ads: shown between every 3rd session for free users

* Rewarded ads: "watch ad to double XP this session" \- available to all users

* GDPR/ATT: expo-tracking-transparency prompt on first launch (iOS 14.5+)

### **Week 17-18: App Store prep \+ launch**

* TestFlight beta: 200+ testers, 2-week feedback period

* App Store screenshots: 6.7" and 6.1" sizes, all key screens \+ feature callouts

* Privacy manifest (PrivacyInfo.xcprivacy) \- required by Apple from May 2024

* Quality gate: crash-free rate \>99.5%, cold launch \<2s, zero P0 accessibility issues

| Phase 3 Deliverable v1.0 live on the App Store. Freemium model operational, ads running, RevenueCat tracking conversions. Analytics pipeline live \- ready to measure D1/D7/D30 retention and paywall conversion. |
| :---- |

| Phase 4  —  Growth & Expansion  |  Weeks 19+ |
| :---- |

### **Cloud backend (Supabase)**

* User accounts: email \+ Apple Sign-in via Supabase Auth

* Cloud sync: sessions, XP, achievements replicated to Postgres with timestamp-based conflict resolution

* Global leaderboards: weekly XP rankings, category speed records

* Teacher dashboard: class management, student progress tracking, assignment drills

### **Advanced features**

* Multiplayer math races: real-time WebSocket matchmaking, same question set, first to 10 correct wins

* AI adaptive difficulty: on-device ML model adjusts question parameters based on response time and error patterns

* SAT/ACT/GRE prep mode: curated question sets mapped to test categories

* Apple Watch quick drills: 5-question sessions from wrist, syncs XP back to phone

* Home screen widget: daily streak \+ XP progress bar via WidgetKit

# **3\. Database Design**

Phase 1-3 uses a local SQLite database encrypted via SQLCipher. Phase 4 mirrors the schema to Supabase Postgres for cloud sync. All tables use UUID primary keys to avoid collisions during sync. Fields containing PII or sensitive data are encrypted at the application layer before being written.

## **3.1 Schema Overview**

| Table | Purpose | PK | Key FK Relationships |
| :---- | :---- | :---- | :---- |
| users | Core identity \- one row per install (Ph.1-3) or account (Ph.4) | user\_id (UUID) | None |
| sessions | One row per completed drill session | session\_id (UUID) | users.user\_id |
| answers | One row per question answered | answer\_id (UUID) | sessions.session\_id |
| operation\_stats | Aggregated accuracy and speed per operation type | stat\_id (UUID) | users.user\_id |
| xp\_ledger | Append-only log of every XP earn event | ledger\_id (UUID) | users.user\_id, sessions.session\_id |
| achievements | Master list of all achievable badges (seeded from bundle) | achievement\_id (UUID) | None |
| user\_achievements | Which achievements each user has unlocked | ua\_id (UUID) | users.user\_id, achievements.achievement\_id |
| daily\_challenges | One row per calendar date with seeded question config | challenge\_id (UUID) | None |
| challenge\_results | User result for each daily challenge attempted | result\_id (UUID) | users.user\_id, daily\_challenges.challenge\_id |
| settings | Per-user preferences; PII fields application-layer encrypted | settings\_id (UUID) | users.user\_id |

## **3.2 Table Field Definitions**

### **users**

Core identity table. One row per device in offline mode; maps to Supabase auth.users in Phase 4\.

| Field | Type | Encrypted | Purpose |
| :---- | :---- | :---- | :---- |
| user\_id | UUID NOT NULL PK | No | Stable device/account identifier |
| email | TEXT | YES | Stored AES-256 encrypted; NULL in offline mode |
| display\_name | TEXT | YES | User-chosen nickname; AES-256 encrypted |
| level | INTEGER DEFAULT 1 | No | Current level derived from total XP |
| total\_xp | INTEGER DEFAULT 0 | No | Lifetime XP earned across all sessions |
| current\_streak | INTEGER DEFAULT 0 | No | Consecutive days with at least one completed session |
| longest\_streak | INTEGER DEFAULT 0 | No | All-time personal best streak length |
| last\_active\_date | TEXT | No | ISO date string; used to compute daily streak continuity |
| premium | INTEGER DEFAULT 0 | No | 1 \= premium subscriber; truth gated by RevenueCat entitlement |
| created\_at | TEXT NOT NULL | No | ISO8601 timestamp of first app launch |
| updated\_at | TEXT NOT NULL | No | Updated on every write; used for cloud sync conflict resolution |

### **sessions**

One row per completed drill session. Captures the configuration chosen and high-level outcome metrics.

| Field | Type | Encrypted | Purpose |
| :---- | :---- | :---- | :---- |
| session\_id | UUID NOT NULL PK | No | Unique session identifier |
| user\_id | UUID NOT NULL FK | No | References users.user\_id |
| operations | TEXT NOT NULL | No | JSON array of operation types, e.g. \["ADD","MULT"\] |
| difficulty | TEXT NOT NULL | No | EASY | MEDIUM | HARD |
| timed | INTEGER NOT NULL | No | 1 \= timed mode; 0 \= untimed |
| time\_limit\_secs | INTEGER | No | Duration limit if timed; NULL otherwise |
| total\_questions | INTEGER NOT NULL | No | Total questions presented in the session |
| correct | INTEGER NOT NULL | No | Number answered correctly |
| incorrect | INTEGER NOT NULL | No | Number answered incorrectly |
| accuracy\_pct | REAL NOT NULL | No | Computed: correct / total\_questions x 100 |
| avg\_response\_ms | INTEGER NOT NULL | No | Average milliseconds from display to submission |
| xp\_earned | INTEGER DEFAULT 0 | No | XP awarded for this session |
| completed\_at | TEXT NOT NULL | No | ISO8601 timestamp at session end |

### **answers**

Granular question-level log. Enables per-operation accuracy analysis and difficulty tuning in the stats dashboard.

| Field | Type | Purpose |
| :---- | :---- | :---- |
| answer\_id | UUID NOT NULL PK | Unique row identifier |
| session\_id | UUID NOT NULL FK | References sessions.session\_id (ON DELETE CASCADE) |
| question\_text | TEXT NOT NULL | Rendered question string, e.g. "34 x 17" |
| correct\_answer | TEXT NOT NULL | Expected answer as string (handles decimals and fractions) |
| user\_answer | TEXT | What the user entered; NULL if skipped or timed out |
| is\_correct | INTEGER NOT NULL | 1 \= correct; 0 \= incorrect or skipped |
| response\_ms | INTEGER | Milliseconds from question display to submission |
| operation\_type | TEXT NOT NULL | ADD | SUB | MULT | DIV | SQ | CUBE | SQRT | EXP | PEMDAS | FRAC | DEC | PCT |
| difficulty | TEXT NOT NULL | EASY | MEDIUM | HARD |
| question\_index | INTEGER NOT NULL | Position within the session (0-based) |
| answered\_at | TEXT NOT NULL | ISO8601 timestamp |

### **operation\_stats**

Materialized aggregates per operation type, updated after every session. Avoids full table scans on the stats dashboard.

| Field | Type | Purpose |
| :---- | :---- | :---- |
| stat\_id | UUID NOT NULL PK | Unique row identifier |
| user\_id | UUID NOT NULL FK | References users.user\_id |
| operation\_type | TEXT NOT NULL | Operation type enum (same values as answers.operation\_type) |
| total\_attempted | INTEGER DEFAULT 0 | Lifetime questions attempted for this operation |
| total\_correct | INTEGER DEFAULT 0 | Lifetime correct answers for this operation |
| accuracy\_pct | REAL DEFAULT 0 | Rolling accuracy percentage |
| avg\_response\_ms | INTEGER DEFAULT 0 | Rolling average response time in milliseconds |
| best\_response\_ms | INTEGER | Personal best (fastest correct answer) in milliseconds |
| sessions\_count | INTEGER DEFAULT 0 | Number of sessions that included this operation |
| last\_practiced\_at | TEXT | ISO8601 timestamp of most recent practice |

| Constraint | UNIQUE(user\_id, operation\_type) — one row per user per operation type. |
| :---: | :---- |

### **xp\_ledger**

Append-only XP event log. Never updated, only inserted. Enables auditable XP history and conflict-free cloud sync.

| Field | Type | Purpose |
| :---- | :---- | :---- |
| ledger\_id | UUID NOT NULL PK | Unique event identifier |
| user\_id | UUID NOT NULL FK | References users.user\_id |
| session\_id | UUID FK | References sessions.session\_id; NULL for non-session XP (login bonus, achievement) |
| xp\_amount | INTEGER NOT NULL | XP earned in this event (positive only; always append, never subtract) |
| reason | TEXT NOT NULL | SESSION\_COMPLETE | STREAK\_BONUS | SPEED\_BONUS | DAILY\_CHALLENGE | ACHIEVEMENT |
| earned\_at | TEXT NOT NULL | ISO8601 timestamp; primary sort key for sync ordering |

### **achievements**

Master list of all badges. Populated at first launch from a bundled JSON seed file. New achievements added via app updates.

| Field | Type | Purpose |
| :---- | :---- | :---- |
| achievement\_id | UUID NOT NULL PK | Stable identifier (same across all users and devices) |
| slug | TEXT NOT NULL UNIQUE | Human-readable key, e.g. "streak\_7\_days" — used for seeding and lookups |
| title | TEXT NOT NULL | Display name shown to user, e.g. "Week Warrior" |
| description | TEXT NOT NULL | Criteria description shown on the achievements screen |
| icon\_name | TEXT NOT NULL | Asset name in the app bundle for the badge image |
| xp\_reward | INTEGER DEFAULT 0 | XP granted to user upon unlock |
| is\_premium | INTEGER DEFAULT 0 | 1 \= only unlockable by premium subscribers |

### **user\_achievements**

| Field | Type | Purpose |
| :---- | :---- | :---- |
| ua\_id | UUID NOT NULL PK | Unique record identifier |
| user\_id | UUID NOT NULL FK | References users.user\_id |
| achievement\_id | UUID NOT NULL FK | References achievements.achievement\_id |
| unlocked\_at | TEXT NOT NULL | ISO8601 timestamp of when the achievement was earned |
| notified | INTEGER DEFAULT 0 | 1 \= user has seen the toast; 0 \= pending display on next app open |

| Constraint | UNIQUE(user\_id, achievement\_id) — prevents duplicate unlock records. |
| :---: | :---- |

### **daily\_challenges**

| Field | Type | Purpose |
| :---- | :---- | :---- |
| challenge\_id | UUID NOT NULL PK | Unique challenge identifier |
| challenge\_date | TEXT NOT NULL UNIQUE | ISO date (YYYY-MM-DD); UNIQUE ensures one challenge per day |
| seed | INTEGER NOT NULL | RNG seed derived from date hash; same questions for all users on that day |
| operations | TEXT NOT NULL | JSON array of operation types included in this challenge |
| difficulty | TEXT NOT NULL | Difficulty level for this day |
| question\_count | INTEGER NOT NULL | Total number of questions in the challenge |
| xp\_reward | INTEGER NOT NULL | XP awarded for completion (2x for premium users) |
| created\_at | TEXT NOT NULL | ISO8601 timestamp |

### **challenge\_results**

| Field | Type | Purpose |
| :---- | :---- | :---- |
| result\_id | UUID NOT NULL PK | Unique result identifier |
| user\_id | UUID NOT NULL FK | References users.user\_id |
| challenge\_id | UUID NOT NULL FK | References daily\_challenges.challenge\_id |
| session\_id | UUID FK | References sessions.session\_id for the linked attempt |
| completed | INTEGER DEFAULT 0 | 1 \= challenge finished; 0 \= started but abandoned |
| score | INTEGER DEFAULT 0 | Number of correct answers out of question\_count |
| xp\_awarded | INTEGER DEFAULT 0 | Actual XP given (includes premium multiplier if applicable) |
| completed\_at | TEXT | ISO8601 timestamp; NULL if not completed |

| Constraint | UNIQUE(user\_id, challenge\_id) — one attempt per user per calendar day. |
| :---: | :---- |

### **settings**

Per-user preferences. String fields that could contain PII are encrypted at the application layer before storage.

| Field | Type | Encrypted | Purpose |
| :---- | :---- | :---- | :---- |
| settings\_id | UUID NOT NULL PK | No | Unique record |
| user\_id | UUID NOT NULL FK UNIQUE | No | References users.user\_id; one settings row per user |
| notifications\_on | INTEGER DEFAULT 1 | No | 1 \= daily challenge push notifications enabled |
| push\_token | TEXT | YES | Expo push token; AES-256 encrypted before storage |
| sound\_on | INTEGER DEFAULT 1 | No | 1 \= sound effects enabled |
| haptics\_on | INTEGER DEFAULT 1 | No | 1 \= haptic feedback enabled |
| theme | TEXT DEFAULT "default" | No | Selected visual theme slug (unlocked themes stored here) |
| default\_difficulty | TEXT DEFAULT "EASY" | No | Pre-selected difficulty shown on drill config screen |
| show\_explanations | INTEGER DEFAULT 1 | No | 1 \= show answer explanation after incorrect answers |
| gdpr\_consent | INTEGER DEFAULT 0 | No | 1 \= user has accepted analytics tracking consent |
| updated\_at | TEXT NOT NULL | No | ISO8601 timestamp for cloud sync conflict detection |

# **4\. Security Measures**

DigitDrill applies security in layers: encrypted local storage, safe SQL patterns enforced by linting, authenticated API calls, and rate limiting on all server endpoints. Security requirements are treated as non-negotiable from day one rather than retrofitted post-launch.

## **4.1 Local Database Encryption**

| Measure | Implementation | Scope |
| :---- | :---- | :---- |
| SQLCipher full-database encryption | AES-256-CBC on the entire SQLite file. Key derived via HKDF(device\_id \+ app\_secret) | All local data at rest |
| Application-layer field encryption | AES-256-GCM on individual PII fields (email, display\_name, push\_token) before write to SQLite | users, settings tables |
| Key storage in Keychain | Encryption keys stored in iOS Keychain via expo-secure-store with kSecAttrAccessibleAfterFirstUnlock attribute | All encryption keys |
| Key rotation on cloud login | On Phase 4 account login, re-derive key from server-issued per-user secret XOR device ID | Phase 4 backend |
| No plaintext in logs | Sentry config strips all PII fields from crash reports. ESLint rule bans console.log in production builds | All environments |

## **4.2 SQL Injection Prevention**

| Always use parameterized queries \- never string interpolation in SQL SAFE:   db.runAsync("INSERT INTO sessions VALUES (?, ?, ?)", \[id, userId, ops\]) UNSAFE: db.runAsync(\`INSERT INTO sessions VALUES ('${id}', ...)\`) Enforcement: custom ESLint plugin flags any template literal passed directly to db.runAsync, db.getAsync, or db.allAsync. PRs with raw SQL interpolation are blocked from merging. |
| :---- |

## **4.3 Authentication (Phase 4\)**

| Concern | Implementation |
| :---- | :---- |
| Identity provider | Supabase Auth with Apple Sign-in (required for App Store) \+ email/password |
| Token storage | JWT access token stored in iOS Keychain via expo-secure-store \- never in AsyncStorage or Redux |
| Token lifetime | Access token: 1 hour. Refresh token: 30 days, rotated on every use (Supabase default) |
| Refresh flow | Supabase JS client auto-refreshes tokens; app intercepts 401 responses and retries after successful refresh |
| Biometric re-auth | Face ID / Touch ID required before viewing detailed stats or changing subscription settings |
| Session revocation | Logout invalidates refresh token server-side; local Keychain entry cleared; SQLite encryption key wiped |
| Account deletion | GDPR-compliant: deletes all Supabase rows, revokes all tokens, wipes local SQLite file and Keychain entries |

## **4.4 API Rate Limiting (Phase 4\)**

| Endpoint / Action | Limit | Mechanism |
| :---- | :---- | :---- |
| POST /auth/sign-in | 5 attempts / 15 min per IP | Supabase Auth built-in \+ Edge Function middleware |
| POST /auth/sign-up | 3 accounts / 24 hr per IP | Edge Function \+ Upstash Redis sliding window counter |
| POST /sessions (cloud sync) | 120 writes / min per user\_id | Row-Level Security \+ Edge Function rate limiter |
| GET /leaderboard | 60 reads / min per user\_id | Edge Function with Redis token bucket algorithm |
| POST /challenge-results | 1 submission / day per challenge | UNIQUE(user\_id, challenge\_id) enforced at DB level |
| POST /achievements/unlock | 50 / hr per user\_id | Edge Function; prevents replay attacks from compromised devices |
| Password reset email | 3 / hr per email address | Supabase Auth built-in |

## **4.5 Network Security**

* All API calls over HTTPS/TLS 1.3; certificate pinning via react-native-ssl-pinning for the Supabase domain

* App Transport Security (ATS) enforced \- no cleartext HTTP connections allowed

* No sensitive data in URL query parameters; all secrets sent in request body or Authorization header

* Content-Security-Policy headers on any WebView used for help/settings pages

* npm audit runs in CI pipeline; high/critical severity vulnerabilities block PR merges

## **4.6 Privacy & Compliance**

* App Tracking Transparency (ATT) prompt shown before any AdMob behavioral tracking on iOS 14.5+

* Privacy manifest (PrivacyInfo.xcprivacy) declares all API usage and data collection \- required by Apple since May 2024

* GDPR: explicit consent screen for analytics (Mixpanel). Opt-out deletes all analytics data from Mixpanel servers

* COPPA: age gate on account creation. Users indicating age \<13 receive no behavioral advertising

* Data minimization: only fields documented in this schema are collected; no undeclared telemetry

# **5\. Monetization Strategy**

DigitDrill uses a freemium model with two primary revenue streams: a premium subscription targeting power users, and display and interstitial advertising for the free tier. A rewarded ad unit bridges both tiers, improving free-user retention while generating high-eCPM inventory.

## **5.1 Premium Subscription**

| Plan | Price | Trial | Target Segment |
| :---- | :---- | :---- | :---- |
| Monthly | $4.99/month | None | Users who want to try premium without committing |
| Annual | $29.99/year | 7-day free trial | Core power users; \~50% discount vs monthly drives conversion |
| Lifetime (Phase 2+) | $59.99 one-time | None | Whales segment; high LTV, reduces churn concern |

Premium unlocks: all 12 drill types, custom drill builder, unlimited stats history, advanced analytics, all visual themes, no ads, and 2x daily challenge XP multiplier.

## **5.2 Advertising (Free Tier)**

| Ad Type | Placement | Frequency | Est. eCPM (US Education) |
| :---- | :---- | :---- | :---- |
| Banner | Bottom of Home \+ Stats screens | Always visible for free users | $1.50 \- $2.50 |
| Interstitial | After session summary screen | Every 3rd session for free users | $8 \- $14 |
| Rewarded | Double XP offer before session start | User-initiated; max 1 per session | $12 \- $20 |

| AdMob education vertical benchmarks (US market, 2024\) Banner eCPM:        $1.50 \- $2.50   (conservative) Interstitial eCPM:  $8.00 \- $14.00  (conservative); $14 \- $22 (optimistic) Rewarded eCPM:      $12.00 \- $20.00 (high completion rate \= premium inventory pricing) Fill rate:          \~85% assumed for all formats in the US market Source: AdMob internal benchmarks; Appodeal 2024 education vertical report |
| :---- |

## **5.3 Revenue Projections**

Four scenarios modeled below. Assumptions: 70% of installs are free users. DAU/total user ratio declines with scale (typical mobile retention curve). Ad impressions per free DAU: 2 banner/day, 0.67 interstitials/day (every 3rd session), 0.30 rewarded uptake/day.

### **Scenario A  \-  Early Stage  (1,000 users  |  200 DAU)**

| Revenue Source | Calculation Detail | Monthly |
| :---- | :---- | :---- |
| Premium subscriptions | 1,000 x 5% conversion x $3.50 blended ARPU | $175 |
| Banner ads | 140 free DAU x 2 impressions x 30 days x $2.00 eCPM / 1,000 | $17 |
| Interstitial ads | 140 x 0.67 x 30 days x $11.00 eCPM / 1,000 | $31 |
| Rewarded ads | 200 DAU x 0.30 x 30 days x $16.00 eCPM / 1,000 | $29 |
| TOTAL |  | $252 / month |

### **Scenario B  \-  Growth Stage  (10,000 users  |  2,500 DAU)**

| Revenue Source | Calculation Detail | Monthly |
| :---- | :---- | :---- |
| Premium subscriptions | 10,000 x 7% conversion x $3.50 blended ARPU | $2,450 |
| Banner ads | 1,750 free DAU x 2 x 30 x $2.00 / 1,000 | $210 |
| Interstitial ads | 1,750 x 0.67 x 30 x $11.00 / 1,000 | $387 |
| Rewarded ads | 2,500 x 0.30 x 30 x $16.00 / 1,000 | $360 |
| TOTAL |  | $3,407 / month  (\~$41K / year) |

### **Scenario C  \-  Scale Stage  (100,000 users  |  30,000 DAU)**

| Revenue Source | Calculation Detail | Monthly |
| :---- | :---- | :---- |
| Premium subscriptions | 100,000 x 9% conversion x $3.50 blended ARPU | $31,500 |
| Banner ads | 21,000 free DAU x 2 x 30 x $2.00 / 1,000 | $2,520 |
| Interstitial ads | 21,000 x 0.67 x 30 x $11.00 / 1,000 | $4,642 |
| Rewarded ads | 30,000 x 0.30 x 30 x $16.00 / 1,000 | $4,320 |
| TOTAL |  | $42,982 / month  (\~$516K / year) |

### **Scenario D  \-  Breakout Stage  (500,000 users  |  150,000 DAU)**

| Revenue Source | Calculation Detail | Monthly |
| :---- | :---- | :---- |
| Premium subscriptions | 500,000 x 10% conversion x $3.50 blended ARPU | $175,000 |
| Banner ads | 105,000 free DAU x 2 x 30 x $2.20 / 1,000 | $13,860 |
| Interstitial ads | 105,000 x 0.67 x 30 x $12.00 / 1,000 | $25,326 |
| Rewarded ads | 150,000 x 0.30 x 30 x $17.00 / 1,000 | $22,950 |
| TOTAL |  | $237,136 / month  (\~$2.85M / year) |

| Important revenue notes Apple App Store revenue share: 30% in subscription year 1; 15% from year 2 onward (Small Business Program). All figures above are GROSS. Apply the Apple cut to subscription lines only \- ad revenue is direct. Blended ARPU of $3.50/month assumes 60% annual plan ($2.50 effective monthly) \+ 40% monthly plan ($4.99). Rewarded ad eCPM increases with volume; higher user counts attract premium advertisers and improve fill rate. US market assumed for all eCPM benchmarks. International users will average 30-60% lower ad revenue. |
| :---- |

## **5.4 Summary Table**

| Scenario | Total Users | DAU | Premium Conv. | Monthly Revenue | Annual Revenue |
| :---- | :---- | :---- | :---- | :---- | :---- |
| A: Early stage | 1,000 | 200 | 5% | $252 | $3,024 |
| B: Growth stage | 10,000 | 2,500 | 7% | $3,407 | $40,884 |
| C: Scale stage | 100,000 | 30,000 | 9% | $42,982 | $515,784 |
| D: Breakout stage | 500,000 | 150,000 | 10% | $237,136 | $2,845,632 |

## **5.5 Conversion Optimization Tactics**

* Paywall triggered at high-emotion moments: first level-up, first achievement, first 7-day streak

* A/B test paywall layout via RevenueCat Experiments: annual-first vs monthly-first price anchoring

* 7-day free trial on annual plan reduces friction for the highest-LTV user segment

* Rewarded ads act as a premium taste test \- users who engage with rewarded ads convert to premium at 2x base rate

* Churn intervention: push notification at 2-day lapse with streak save prompt; 3-day premium extension via RevenueCat Promotionals

* B2B classroom tier (Phase 4): $9.99/month per teacher covering full class roster \- separate from consumer subscription

# **6\. Milestone Summary**

| Milestone | Target | Definition of Done |
| :---- | :---- | :---- |
| M1: Playable prototype | Week 6 | All 12 operation types working, sessions persisted locally, installable via Expo Go |
| M2: Beta-ready build | Week 12 | XP/levels/achievements live, stats dashboard, daily challenge, TestFlight sent to 100 testers |
| M3: v1.0 App Store launch | Week 18 | Approved on App Store, freemium split live, ads running, RevenueCat tracking conversions |
| M4: Cloud sync live | Week 26 | Supabase backend deployed, user accounts, cloud sync, leaderboards operational |
| M5: Multiplayer alpha | Week 34 | Real-time math races in closed alpha with 100 users |
| M6: Sustainable revenue | Month 12 | MRR \> $10,000  |  D30 retention \> 20%  |  App Store rating \>= 4.5 stars |

| Key risks and mitigations Risk: Low D7 retention (\<15%)     \-\> A/B test streak UI and daily challenge difficulty before launch Risk: App Store rejection          \-\> Privacy manifest, ATT prompt, and reviewer notes submitted with build Risk: AdMob low fill rate          \-\> Add AppLovin MAX mediation as fallback network in Phase 3 Risk: SQLCipher key loss on wipe   \-\> Phase 4 cloud sync makes data recoverable; documented in onboarding Risk: RevenueCat outage            \-\> Cache last-known entitlement locally; 24-hour grace period before gating Risk: COPPA enforcement action     \-\> Age gate \+ no behavioral ads for \<13 implemented from day one |
| :---- |

# **7\. Route Architecture**

DigitDrill uses **Expo Router** (file-based routing). Every screen maps 1-to-1 to a file inside the `app/` directory. Groups in parentheses (e.g. `(tabs)`, `(modals)`) configure the navigator type without contributing a URL segment.

## **7.1 Directory Tree**

```
app/
├── _layout.tsx                     Root layout — fonts, Zustand hydration, SQLite init, route guard
├── index.tsx                       Redirect → /(tabs)/home (returning user) or /onboarding/welcome (first launch)
│
├── (tabs)/
│   ├── _layout.tsx                 Bottom tab bar — 4 tabs; tab bar hidden inside drill/ and daily-challenge/ stacks
│   ├── home.tsx                    Streak card, XP progress bar, daily challenge CTA, achievements shortcut
│   ├── practice.tsx                Practice hub — recent sessions list + "Start Drill" CTA → drill/config
│   ├── stats.tsx                   Stats dashboard — accuracy bar chart, solve-time trend line, streak calendar
│   └── settings.tsx                Settings root — list of links to settings/ sub-screens
│
├── drill/
│   ├── _layout.tsx                 Stack navigator — tab bar hidden, swipe-back disabled during session
│   ├── config.tsx                  Operation picker, difficulty selector, timed/untimed toggle, question count
│   ├── session.tsx                 Active question — large number display, custom numeric keypad, countdown timer
│   └── summary.tsx                 Post-session — accuracy %, XP earned, avg response time, personal best flag
│
├── stats/
│   └── [operation].tsx             Per-operation drilldown — accuracy trend, speed histogram, weakest question patterns
│
├── daily-challenge/
│   ├── _layout.tsx                 Stack navigator
│   ├── index.tsx                   Challenge intro — today's operations, difficulty badge, XP reward, Start button
│   ├── session.tsx                 Active challenge — same UI as drill/session; seed-locked question set
│   └── result.tsx                  Challenge result — score, XP awarded, 2x premium multiplier label if applicable
│
├── achievements/
│   ├── index.tsx                   Badge gallery — unlocked badges + locked previews, XP per badge
│   └── [id].tsx                    Achievement detail — criteria, unlock date, XP reward, locked state preview
│
├── settings/
│   ├── _layout.tsx                 Nested stack pushed from the settings tab
│   ├── notifications.tsx           Daily reminder time picker, push notification enable/disable
│   ├── subscription.tsx            Current plan display, upgrade CTA, manage/cancel via RevenueCat
│   ├── theme.tsx                   Theme picker — premium gate on locked themes
│   └── privacy.tsx                 Analytics consent toggle, GDPR opt-out, account + data deletion (COPPA-safe)
│
├── onboarding/
│   ├── _layout.tsx                 Stack — back gesture disabled; cannot be skipped
│   ├── welcome.tsx                 Value prop carousel, feature highlights, Continue CTA
│   ├── age-gate.tsx                COPPA — birth year picker; age < 13 disables behavioral ad tracking
│   ├── tracking-consent.tsx        ATT prompt wrapper (expo-tracking-transparency) + GDPR consent copy
│   └── notifications.tsx           Push opt-in rationale screen shown before the iOS system permission prompt
│
├── (modals)/
│   ├── _layout.tsx                 Modal presentation style — sheet on iOS, full-screen slide on Android
│   ├── paywall.tsx                 Feature comparison table, annual vs monthly pricing, 7-day free trial CTA
│   ├── level-up.tsx                Level-up celebration — confetti overlay, new level number, newly unlocked content
│   └── rewarded-ad.tsx             "Watch an ad for 2x XP this session" offer sheet — user-initiated only
│
└── (auth)/                         ← Phase 4 (Supabase backend)
    ├── _layout.tsx
    ├── sign-in.tsx                 Email/password + Apple Sign-in via Supabase Auth
    ├── sign-up.tsx                 Registration — display name, email, password, age re-check
    └── forgot-password.tsx         Password reset — email input, confirmation screen

    leaderboard/                    ← Phase 4
    ├── index.tsx                   Weekly XP leaderboard — global rankings, user's position highlighted
    └── [operation].tsx             Per-operation speed leaderboard — fastest correct answers by operation type

    profile/
    └── index.tsx                   User profile — display name, avatar, lifetime XP, sign-out, biometric re-auth gate
```

## **7.2 Route Table**

| Route | File | Navigator | Premium Gate | Phase |
| :---- | :---- | :---- | :---- | :---- |
| `/` | `index.tsx` | Redirect | — | 1 |
| `/(tabs)/home` | `(tabs)/home.tsx` | Tab | No | 1 |
| `/(tabs)/practice` | `(tabs)/practice.tsx` | Tab | No | 1 |
| `/(tabs)/stats` | `(tabs)/stats.tsx` | Tab | Partial — history \> 30 days locked | 2 |
| `/(tabs)/settings` | `(tabs)/settings.tsx` | Tab | No | 1 |
| `/drill/config` | `drill/config.tsx` | Stack | Partial — 5 of 12 op types free | 1 |
| `/drill/session` | `drill/session.tsx` | Stack | No | 1 |
| `/drill/summary` | `drill/summary.tsx` | Stack | No | 1 |
| `/stats/[operation]` | `stats/[operation].tsx` | Push | No | 2 |
| `/daily-challenge` | `daily-challenge/index.tsx` | Stack | No — 2x XP for premium only | 2 |
| `/daily-challenge/session` | `daily-challenge/session.tsx` | Stack | No | 2 |
| `/daily-challenge/result` | `daily-challenge/result.tsx` | Stack | No | 2 |
| `/achievements` | `achievements/index.tsx` | Push | No | 2 |
| `/achievements/[id]` | `achievements/[id].tsx` | Push | Partial — premium badges locked | 2 |
| `/settings/notifications` | `settings/notifications.tsx` | Nested Stack | No | 2 |
| `/settings/subscription` | `settings/subscription.tsx` | Nested Stack | No | 3 |
| `/settings/theme` | `settings/theme.tsx` | Nested Stack | Partial — locked themes | 3 |
| `/settings/privacy` | `settings/privacy.tsx` | Nested Stack | No | 3 |
| `/onboarding/welcome` | `onboarding/welcome.tsx` | Stack | — | 1 |
| `/onboarding/age-gate` | `onboarding/age-gate.tsx` | Stack | — | 1 |
| `/onboarding/tracking-consent` | `onboarding/tracking-consent.tsx` | Stack | — | 3 |
| `/onboarding/notifications` | `onboarding/notifications.tsx` | Stack | — | 2 |
| `/(modals)/paywall` | `(modals)/paywall.tsx` | Modal | — | 3 |
| `/(modals)/level-up` | `(modals)/level-up.tsx` | Modal | — | 2 |
| `/(modals)/rewarded-ad` | `(modals)/rewarded-ad.tsx` | Modal | — | 3 |
| `/(auth)/sign-in` | `(auth)/sign-in.tsx` | Stack | — | 4 |
| `/(auth)/sign-up` | `(auth)/sign-up.tsx` | Stack | — | 4 |
| `/(auth)/forgot-password` | `(auth)/forgot-password.tsx` | Stack | — | 4 |
| `/leaderboard` | `leaderboard/index.tsx` | Push | No | 4 |
| `/leaderboard/[operation]` | `leaderboard/[operation].tsx` | Push | No | 4 |
| `/profile` | `profile/index.tsx` | Push | No | 4 |

## **7.3 Navigation Flows**

### **First-launch flow**
`/` → `/onboarding/welcome` → `/onboarding/age-gate` → `/(tabs)/home`
*(Tracking consent and notification opt-in inserted at their respective phase milestones)*

### **Drill flow**
`/(tabs)/practice` → `/drill/config` → `/drill/session` → `/drill/summary` → back to `/(tabs)/practice`
*Level-up modal (`/(modals)/level-up`) presented over `/drill/summary` when a level threshold is crossed.*
*Paywall modal (`/(modals)/paywall`) presented from `/drill/config` when a locked operation type is tapped.*

### **Daily challenge flow**
`/(tabs)/home` → `/daily-challenge` → `/daily-challenge/session` → `/daily-challenge/result` → back to `/(tabs)/home`

### **Stats drilldown flow**
`/(tabs)/stats` → `/stats/[operation]`
*Tapping any operation row or chart segment navigates to the per-operation drilldown.*

### **Achievements flow**
`/(tabs)/home` (achievements shortcut) → `/achievements` → `/achievements/[id]`

### **Settings flow**
`/(tabs)/settings` → `/settings/notifications` | `/settings/subscription` | `/settings/theme` | `/settings/privacy`

### **Rewarded ad flow**
`/drill/config` (offer shown before session start) → `/(modals)/rewarded-ad` → `/drill/session`
*(Ad watched: 2x XP flag set in session config. Dismissed: session starts at 1x XP.)*

### **Phase 4 auth flow**
`/(tabs)/settings` → `/profile` → `/(auth)/sign-in` or `/(auth)/sign-up`
*On successful sign-in: cloud sync initiated, leaderboard unlocked, tab bar profile avatar updated.*

---

# **8\. Project File Architecture**

All shareable logic lives in `src/`. The `app/` directory (Section 7\) contains only Expo Router screen files — screens are intentionally thin. They read from Zustand stores and dispatch store actions; they never import controllers or repositories directly.

## **8.1 Data Flow**

```
app/ screen
    │
    ▼  (reads state, dispatches actions)
src/stores/          ← Zustand stores — sole entry point for business logic from the UI
    │
    ▼  (calls on action dispatch)
src/controllers/     ← orchestrate multi-table operations and service calls
    │         │
    ▼         ▼
src/db/       src/services/    ← repositories (SQL) and cross-cutting services
repositories/
    │
    ▼
src/models/          ← TypeScript interfaces; shared by repositories, controllers, stores, and screens
```

`SyncService` (Phase 4\) owns all Supabase API calls — there is no separate `api/` folder.

## **8.2 Directory Tree**

```
src/
│
├── models/
│   ├── User.ts                  Interface for the users table row
│   ├── Session.ts               Interface for the sessions table row
│   ├── Answer.ts                Interface for the answers table row
│   ├── OperationStats.ts        Interface for the operation_stats table row
│   ├── XpLedger.ts              Interface for the xp_ledger table row
│   ├── Achievement.ts           Interface for the achievements table row
│   ├── UserAchievement.ts       Interface for the user_achievements table row
│   ├── DailyChallenge.ts        Interface for the daily_challenges table row
│   ├── ChallengeResult.ts       Interface for the challenge_results table row
│   ├── Settings.ts              Interface for the settings table row
│   ├── Question.ts              Shape of a generated question (not a DB table)
│   └── DrillConfig.ts           Shape of a drill configuration (not a DB table)
│
├── db/
│   ├── context.ts               SQLite connection singleton; SQLCipher key init via HKDF(deviceId + appSecret)
│   ├── migrations/
│   │   ├── v001_initial_schema.ts   CREATE TABLE statements for all 10 tables
│   │   └── runner.ts            Reads DB user_version pragma; applies pending migrations in order
│   └── repositories/            One file per table; all SQL via parameterized queries only
│       ├── UserRepository.ts
│       ├── SessionRepository.ts
│       ├── AnswerRepository.ts
│       ├── OperationStatsRepository.ts
│       ├── XpLedgerRepository.ts
│       ├── AchievementRepository.ts
│       ├── UserAchievementRepository.ts
│       ├── DailyChallengeRepository.ts
│       ├── ChallengeResultRepository.ts
│       └── SettingsRepository.ts
│
├── controllers/
│   ├── UserController.ts            First-launch identity init; daily streak compute and midnight reset
│   ├── SessionController.ts         start() / recordAnswer() / complete(); writes sessions + answers tables;
│   │                                delegates to XpController and AchievementController on complete
│   ├── XpController.ts              XP calculation (base × speed multiplier × streak bonus); appends xp_ledger row;
│   │                                updates users.total_xp and level; returns level-up flag to store
│   ├── AchievementController.ts     Event-driven checks after every session write; unlocks badges;
│   │                                writes user_achievements; sets notified = 0 to queue toast
│   ├── DailyChallengeController.ts  Generates today's question set from seed; records challenge_results;
│   │                                applies 2× XP multiplier for premium users
│   ├── StatsController.ts           Recomputes operation_stats aggregates; produces chart-ready data
│   │                                (accuracy by category, solve-time trend, streak calendar)
│   └── SettingsController.ts        Read / write settings table; triggers NotificationService reschedule
│                                    when reminder time changes
│
├── services/
│   ├── generators/                  One generator per operation type; each unit-testable in isolation
│   │   ├── BaseGenerator.ts         Abstract base class — generate(config): Question; validateAnswer()
│   │   ├── AddGenerator.ts
│   │   ├── SubtractGenerator.ts
│   │   ├── MultiplyGenerator.ts
│   │   ├── DivideGenerator.ts
│   │   ├── SquaresGenerator.ts
│   │   ├── CubesGenerator.ts
│   │   ├── SqrtGenerator.ts         Overrides validateAnswer() with configurable tolerance
│   │   ├── ExponentsGenerator.ts
│   │   ├── PemdasGenerator.ts
│   │   ├── FractionsGenerator.ts
│   │   └── PercentagesGenerator.ts
│   │   └── DecimalsGenerator.ts
│   ├── QuestionGeneratorService.ts  Dispatcher — maps OperationType → generator instance;
│   │                                handles weighted random sampling for mixed-mode drills
│   ├── EncryptionService.ts         AES-256-GCM field encrypt / decrypt; HKDF key derivation wrapper
│   ├── NotificationService.ts       Expo push notification schedule and cancel; reads settings for reminder time
│   ├── RevenueCatService.ts         Entitlement check; purchase flow; paywall trigger; 24-hour grace cache
│   ├── AdMobService.ts              Interstitial preload / show (every 3rd session); rewarded ad request flow;
│   │                                banner visibility toggle; all gated to free-tier users only
│   ├── AnalyticsService.ts          Mixpanel event tracking; user identification; GDPR opt-out / data delete
│   ├── SentryService.ts             Sentry init; PII field scrub config; source-map upload hook for CI
│   └── SyncService.ts               Phase 4 — Supabase client init; cloud sync (sessions, XP, achievements);
│                                    timestamp-based conflict resolution; all Supabase API calls live here
│
├── stores/
│   ├── userStore.ts           User identity, level, total XP, current streak, longest streak, premium flag
│   ├── sessionStore.ts        Active drill state — current question, answers[], elapsed time, XP multiplier flag
│   ├── settingsStore.ts       User preferences; hydrated from settings table on app launch
│   └── entitlementStore.ts    RevenueCat entitlement cache; exposes isPremium boolean consumed by all gates
│
├── components/
│   ├── NumericKeypad.tsx        Custom numeric input pad used on drill/session and daily-challenge/session
│   ├── QuestionDisplay.tsx      Large-type question renderer with optional step-by-step explanation slot
│   ├── SessionTimer.tsx         Countdown ring used in timed drill mode
│   ├── XpBar.tsx                Animated XP progress bar shown on home and drill/summary
│   ├── StreakBadge.tsx           Flame icon + day count; used on home and stats
│   ├── AchievementToast.tsx     Slide-in toast triggered by usePendingAchievements hook
│   ├── OperationPicker.tsx      Grid of operation type tiles with free/locked state; used on drill/config
│   ├── DifficultySelector.tsx   EASY / MEDIUM / HARD pill selector; used on drill/config
│   ├── StatCard.tsx             Reusable metric card (label + value + optional delta); used on stats screens
│   └── PremiumLockOverlay.tsx   Semi-transparent lock icon + "Go Premium" CTA overlay for gated features
│
├── hooks/
│   ├── useSession.ts              Wraps sessionStore — exposes start(), submitAnswer(), endSession()
│   ├── useEntitlement.ts          Reads entitlementStore.isPremium; provides requirePremium() gate helper
│   ├── usePendingAchievements.ts  Polls user_achievements where notified = 0; triggers AchievementToast
│   ├── useStreak.ts               Reads userStore streak fields; returns current, longest, isActiveToday
│   └── useDailyChallenge.ts       Reads today's challenge from DailyChallengeController; completion status
│
├── constants/
│   ├── operations.ts          OperationType enum (ADD | SUB | MULT | DIV | SQ | CUBE | SQRT | EXP | PEMDAS | FRAC | DEC | PCT);
│   │                          DifficultyConfig objects per operation type (minDigits, maxDigits, allowNegatives, requiresCarry)
│   ├── levels.ts              XP threshold array for levels 1–50 using exponential curve
│   ├── achievementSeed.ts     30 achievement definitions — slug, title, description, iconName, xpReward, isPremium
│   ├── theme.ts               Design tokens — colors, spacing scale, typography scale, shadow presets
│   └── config.ts              App-wide config — free-tier op type limit (5/12), streak reset hour (midnight),
│                              interstitial ad interval (every 3rd session), rewarded ad cap (1/session)
│
└── utils/
    ├── crypto.ts         UUID v4 generation; HKDF wrapper used by EncryptionService and db/context
    ├── dateUtils.ts      ISO8601 helpers; streak date comparison; daily challenge date key (YYYY-MM-DD)
    ├── formatters.ts     Number display (e.g. 1,234); ms → "1.2s"; XP display with "+" prefix
    ├── validators.ts     Answer correctness: exact string match; sqrt tolerance check; fraction equivalence
    └── seedRng.ts        Deterministic seeded PRNG — used by DailyChallengeController to reproduce
                          identical question sets from the same date seed across all devices
```

## **8.3 Layer Responsibilities**

| Layer | Folder | Imports from | Imported by |
| :---- | :---- | :---- | :---- |
| Screens | `app/` | `stores/`, `components/`, `hooks/`, `constants/` | Nothing |
| Stores | `src/stores/` | `controllers/`, `models/` | `app/` screens, `hooks/` |
| Controllers | `src/controllers/` | `db/repositories/`, `services/`, `models/` | `stores/` |
| Repositories | `src/db/repositories/` | `db/context`, `models/` | `controllers/` |
| Services | `src/services/` | `models/`, `utils/`, `constants/` | `controllers/`, `stores/` |
| Models | `src/models/` | Nothing | All layers |
| Components | `src/components/` | `constants/`, `hooks/` | `app/` screens |
| Hooks | `src/hooks/` | `stores/`, `controllers/` | `app/` screens, `components/` |
| Constants | `src/constants/` | Nothing | All layers |
| Utils | `src/utils/` | Nothing | `services/`, `controllers/`, `db/` |

---

DigitDrill Implementation Plan  v1.0  |  Confidential