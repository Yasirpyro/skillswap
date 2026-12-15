# SkillSwap product context

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

The PRD specifies Next.js App Router, TypeScript, Tailwind, optional shadcn/ui, Lucide, localStorage, and Zod for AI payload validation. The app must run with `npm run dev`. No database, authentication, or deployment dependency is required.

## Users

University students who can teach a skill and want to learn another without paying. AIRICE '26 judges are the demo audience, not a separate product role.

## Product Purpose

Make useful skill exchanges possible without money. Students discover a partner, understand the reciprocal fit, exchange a request, complete a structured learning mission, and retain portfolio evidence.

## Positioning

Skills are the currency. Explainable reciprocal matching finds a partner. Skill Missions turn an accepted exchange into sessions, exercises, and a deliverable.

## Operating Context

One person builds the hackathon demo in two hours. Eight seeded students support at least three reciprocal pairs. Python and Graphic Design must form one exact reciprocal pair. The demo must support changing the current student and survive refresh in the same browser.

## Capabilities and Constraints

- Profiles, marketplace search and category filtering, deterministic matches, exchange requests, dashboard, missions, and portfolio are in scope.
- Preserve the PRD build order, steps 1–9. Landing page and demo polish are stretch work.
- Scores come only from TypeScript rules. Missing evidence contributes zero and has an explanation.
- AI may generate content. It cannot score matches or change request, session, or mission state. A deterministic mission template works without AI.
- Do not fabricate ratings, student counts, verification, testimonials, outcomes, or match values.
- Full onboarding, full profile editing, and a contextual AI assistant are cut. The PRD lists profile creation as mandatory but later limits the demo to seeds; resolve this as described in the design specification, without silently adding an onboarding flow.
- Browser storage is local demo persistence, not a shared multi-user backend.

## Brand Commitments

Name: SkillSwap. Tagline: “Your skills are your currency.”

The PRD calls for light neutral surfaces, deep navy text, a violet/blue accent, restrained rounded cards, and space. The user confirmed that the reference video's visual style should carry across the app while task screens stay straightforward.

## Evidence on Hand

- Agent rules: [.docs/codex (2).md](.docs/codex%20(2).md).
- Full PRD: [.docs/prd (6).md](.docs/prd%20(6).md).
- Visual reference: `ref-design-vid/4d32e42469657663b66a3c08aeccd70e.mp4`.
- At review on 2026-12-15, the workspace contains planning documents, skills, and the reference video. It has no application source or package manifest. `.agents/codex.md` is empty; the populated rules live in `.docs`.

## Product Principles

- Show what each student gives and receives.
- Make every score explainable.
- Make the full exchange loop work before adding polish.
- Keep state changes explicit and independent of AI.
- Preserve useful progress across refresh.
