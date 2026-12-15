# PRD — SkillSwap
**Event:** AIRICE '26 Vibe Coding Challenge (Air University Karachi, Creative Hub)
**Duration:** 2 hours · **Mode:** Individual · **Tagline:** Your skills are your currency.

This PRD is scoped to what one person can actually ship, working alone, in 2 hours, with no pre-built code. Everything mandatory by the question paper ships first. Everything else is stretch, built only if time remains.

---

## 1. Problem (from question paper)

University students have skills (coding, design, video editing, marketing) but no money to pay for new ones. SkillSwap is a non-monetary marketplace where students trade skills directly.

Example the judges will look for: Student A offers Graphic Design, wants Python. Student B offers Python, wants Graphic Design. System must identify them as a match.

## 2. Mandatory features (from question paper — these are not negotiable)

| # | Feature | Meets requirement by |
|---|---|---|
| 1 | Student Profile | Create/view profile: name, offered skills, desired skills |
| 2 | Skill Marketplace | Browse all students and their skills |
| 3 | Search and Filter | Search by name or skill, filter by category |
| 4 | Skill Matching | Deterministic compatibility score + reason, reciprocal matches ranked first |
| 5 | Exchange Requests | Send / accept / reject, no duplicates, no self-requests |
| 6 | Exchange Dashboard | Pending / accepted / completed, both sides visible |
| 7 | User Interface | Responsive, visually clean, no dead buttons |

## 3. Differentiator (ships if core is done — this is what wins "innovation")

**Skill Mission** — once a request is accepted, generate a lightweight structured learning plan instead of leaving the match as a vague "chat now": mission title, 2 sessions per direction, one practical exercise each, one deliverable. Completing it creates a portfolio entry. This is the single feature that separates SkillSwap from "a Tinder for skills" — protect the time for this over any polish item below.

## 4. Build order (strict — do not reorder)

1. Data models + localStorage layer (students, requests, missions)
2. Seed data: 8 students, skills chosen so at least 3 reciprocal pairs exist (must include the exact Graphic Design ↔ Python pair from the question paper)
3. Deterministic matching engine (scoring below) + unit-level sanity check by hand, not a test suite
4. Discover/Marketplace page (list + search + filter)
5. Match detail: score + plain-language reason, "Send Request" button
6. Dashboard: incoming/outgoing requests, accept/reject, active missions
7. Mission generation (local deterministic template first; Gemini call as enhancement if key present and time remains)
8. Mission view: sessions, mark session complete, complete mission → portfolio entry
9. Portfolio page
10. Landing page (last — judges see it first but it's the cheapest page to build)
11. Demo polish: account switcher between 2 seeded students, reset-demo-data button

If time runs out, stop after step 8–9. A working loop with no landing page beats a landing page with a broken loop.

## 4a. Sprint schedule (2-hour window)

| Sprint | Time | Covers steps | Checkpoint |
|---|---|---|---|
| Sprint 0 | 0:00–0:10 | Skills folder review, project scaffold | `npm run dev` boots, blank page renders |
| Sprint 1 | 0:10–0:35 | 1–3 (data models, seed data, matching engine) | Can log a match score to console for the Python↔Graphic Design pair |
| Sprint 2 | 0:35–1:05 | 4–5 (Discover page, match detail, send request) | Can browse, search, and send a request in the UI |
| Sprint 3 | 1:05–1:30 | 6 (Dashboard, accept/reject) | Switching student, accepting a request works end-to-end |
| Sprint 4 | 1:30–1:55 | 7–9 (Mission generation + fallback, mission view, portfolio) | Full 8-step acceptance flow (Section 10) runs once, live |
| Sprint 5 | 1:55–2:00 | 10–11 (landing page, polish) — stretch only | Only touched if Sprint 4 finished early |

Hit a checkpoint late → cut the next sprint's scope, don't cut its time. Protect Sprint 4; it's what makes the acceptance criteria pass.

## 5. Matching engine (deterministic, explainable — never touched by AI)

Score per pair, max 100:
- A offers B's desired skill → 30
- B offers A's desired skill → 30
- Proficiency compatibility → 15
- Availability overlap → 10
- Learning goal alignment → 10
- Teaching/learning style fit → 5

Rules:
- Reciprocal matches (both sides score >0 on the 30-point items) always rank above one-sided matches, regardless of total score.
- No fabricated percentages — if a category can't be computed (missing data), it contributes 0, not a guess.
- Show the score breakdown in plain language next to every match, not just the number.

## 6. AI usage (Gemini — Google Gemini API)

AI is for *explanation and content generation only*. It never:
- sets or adjusts a match score
- approves/rejects a request
- marks a mission or session complete

Used for (in priority order, build only what time allows):
1. Match explanation in natural language (nice-to-have — a template string is an acceptable fallback and may be the shipped version)
2. Mission content generation (sessions/exercises/deliverables) — if the Gemini call fails or there's no key, fall back to a static template mission so the demo never breaks

Env vars: `GEMINI_API_KEY`, `GEMINI_MODEL` (default `gemini-3.5-flash-lite`). Called only from a Next.js Route Handler — never from the browser. Never written to localStorage.

## 7. Stack

Next.js (App Router) · TypeScript · Tailwind · shadcn/ui (only where it saves time) · Lucide icons · localStorage · Zod for the one or two payloads that actually need runtime validation (AI responses). No database, no auth, no deploy dependency — must run with `npm run dev`.

## 8. UI direction

Light neutral background, deep navy text, one violet/blue accent color, rounded-but-restrained cards, spacious layout. One consistent look reused across pages beats five uniquely-styled pages.

## 9. Explicitly cut from the original spec (time-boxing, not disagreement)

- Full unit test suite → replaced with manual verification of the 4 scoring scenarios (reciprocal, one-sided, incompatible, missing-skill) during build, not automated tests
- Multi-step onboarding with full profile editing → seeded students only; a minimal "create your own profile" form only if time remains
- Exhaustive README → short README: what it is, how to run it, env vars, known limitations. `.env.example` included, no real keys.
- Contextual AI learning assistant → out of scope entirely

## 10. Acceptance criteria (must demo live, in this order)

1. Open app, pick Student A (offers Python, wants Graphic Design)
2. Discover Student B (offers Graphic Design, wants Python) — reciprocal match shown with score + reason
3. Send exchange request
4. Switch to Student B, accept it
5. Mission auto-generated, both students' sessions visible
6. Complete a session, complete the mission
7. Portfolio entries appear for both students
8. Refresh the page — everything above still there

AI being down must not block any of these 8 steps.

