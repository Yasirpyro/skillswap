---
name: SkillSwap
description: Your skills are your currency.
colors:
  accent: "#5145cd"
  accent-hover: "#4035ac"
  accent-soft: "#eeebff"
  canvas: "#f4f5f8"
  surface: "#ffffff"
  surface-soft: "#f8f9fc"
  ink: "#14213d"
  ink-muted: "#566176"
  line: "#dde2eb"
  control-line: "#7b879d"
  success: "#166344"
  success-soft: "#eaf6ef"
  warning: "#805400"
  warning-soft: "#fff5da"
  danger: "#af293d"
  danger-soft: "#fdedf0"
  peach: "#f9ddcc"
  mint: "#d9ebe2"
  butter: "#f8edbf"
typography:
  headline:
    fontFamily: "Manrope Variable, Arial, sans-serif"
    fontSize: "44px"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Manrope Variable, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 650
    lineHeight: 1.5
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope Variable, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Manrope Variable, Arial, sans-serif"
    fontSize: "14px"
    lineHeight: 1.4
rounded:
  stage: "28px"
  card: "20px"
  session: "16px"
  control: "12px"
  skill-tile: "13px"
  pill: "99px"
spacing:
  compact: "8px"
  regular: "16px"
  card: "20px"
  grid: "24px"
  panel: "28px"
  section: "32px"
  wide: "48px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
    height: "44px minimum"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
  student-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
  search-field:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "48px minimum"
---

# SkillSwap — UI/UX design system

## Overview

**Creative North Star: "A creative campus exchange"**

SkillSwap helps university students trade skills without money. The user confirmed the reference video's visual style should carry across the app while task screens remain straightforward. A pale outer canvas, white rounded stage, confident Manrope typography, violet actions, and colorful skill artwork express that direction. Paired skill tiles make what each student teaches and learns immediately visible.

**Evidence status:** This document now records the implemented source, not a pre-build proposal. Tokens and responsive values come from `src/app/globals.css`, including its final readability overrides. Behaviors come from `src/components` and `src/lib`. The browser host was unavailable. No screenshot, computed-style inspection, visual fidelity pass, accessibility pass, or real-device verification is claimed. Source-derived values can describe intended browser behavior without proving its rendered result.

**Key Characteristics:**

- Soft neutral workspace with one consistent violet action color.
- Bold rounded sans-serif type and colorful skill artwork.
- Paired skill tiles with familiar task controls.
- Visible deterministic score evidence and explicit student actions.

Read [PRODUCT.md](PRODUCT.md) for audience and purpose. [.docs/codex (2).md](.docs/codex%20(2).md) and [.docs/prd (6).md](.docs/prd%20(6).md) govern functionality and build order. The user's later provider override uses Gemini with `GEMINI_MODEL=gemini-3.5-flash-lite`; provider configuration never belongs in the main student UI.

### Reference and interpretation

Reference: [43-second design video](ref-design-vid/4d32e42469657663b66a3c08aeccd70e.mp4), inspected with ten samples across its duration. Audio was not used.

| Approximate time | Observed language | SkillSwap expression |
| --- | --- | --- |
| 0:00 | Pale outer ground, white inset stage, bold headline, overlapping artwork, pill actions | Neutral stage, strong headings, colorful skill-card artwork |
| 0:04–0:09 | Regrouped cards, left-aligned type, large orange imagery | Repeat artwork vocabulary while app controls remain stationary |
| 0:13–0:17 | Sparse type followed by staggered gallery | Generous section spacing; aligned marketplace cards for comparison |
| 0:22 | Creative portraits surrounding a community headline | Students and complementary skills are the subject |
| 0:26–0:30 | Editorial cards and marketplace row | Rounded student and portfolio cards |
| 0:35–0:39 | Tilted pricing cards and vivid lime panel | Confidence, scale, and artwork; no pricing or memberships |

The implemented artwork is geometry and Lucide icons, not the video's licensed artwork. Static decorative tiles rotate inside artwork headers; the current-student summary has a slight desktop tilt. This source differs from the earlier proposal to reserve all tilt for the optional landing page. Controls and page transitions stay stable. The optional landing page is not implemented and must not be described as shipped.

## Colors

The frontmatter is the normative extracted palette. The code exposes canvas, ink, muted, line, accent, and soft as root CSS properties; other reused colors are literals in the stylesheet.

### Primary

Violet is the primary action, link, selected-detail, and focus color. The darker variant is the primary-button hover state. Pale violet supplies selected and learning-plan surfaces.

### Neutral

The pale canvas surrounds a white app stage. Navy carries headings and primary text. Muted blue-gray supports explanation text. Fine pale borders separate cards and lists; stronger blue-gray outlines define fields.

### State and artwork

Green labels accepted/completed states, amber labels pending states, and red labels rejected/error states. Every state includes readable text; icons supplement it. Peach, mint, butter, lavender, blue, and pink are artwork/avatar treatments, not alternative action colors.

**The Evidence Rule.** Compatibility is a deterministic point total with a stated reason, never a success probability or an AI-generated confidence score.

## Typography

The app imports the local `@fontsource-variable/manrope` package. Both display and body use Manrope Variable with Arial and sans-serif fallbacks. The final cascade sets body text to the frontmatter body role.

| Source role | Implemented desktop | Responsive behavior |
| --- | --- | --- |
| General page heading | Frontmatter headline | Common page heading becomes 30px below 700px |
| Discover heading | 48px | 40px below 1100px; 37px below 700px; 32px below 360px |
| Mission heading | 36px | 29px below 700px |
| Section heading | Frontmatter title | Component-specific headings range from 19–24px |
| Card name | 15px, weight 700 | 17px below 700px |
| Match reason and score label | 14px | Visible at all sizes; no tooltip required |
| Score reason | 13px, line height 1.5 | Match-detail reasons resolve to 14px through its more specific rule |
| Skill values | 15px, weight 650 | Offer/want labels are 14px |
| State badge | 12px | Includes state text |

Scores use tabular numerals and include `/100`. Prose has a maximum measure of 70 characters. Cards can grow for required evidence; do not clip names, skills, or score reasons to preserve equal heights.

**The Legibility Rule.** Required match evidence stays visible at 13–14px; decorative artwork lettering is never the only source of student or skill information.

## Layout

The implemented outer stage caps at 1440px and the main area at 1320px. Standard outer padding is 24px, increasing to 40px above 1500px. Main content uses 44px top, 48px side, and 64px bottom padding. Below 1100px, outer padding becomes 16px and main side padding becomes 28px. Below 700px, the stage becomes edge-to-edge with no outer radius; main side padding is 20px, then 16px below 360px.

The marketplace grid is three columns from 1100px, two from 700–1099px, and one below 700px, with 24px gaps. Student content padding is 20px desktop and 22px mobile. Artwork headers are 188px desktop and 200px mobile. Score breakdowns remain in each card. No fixed card height is applied.

Student detail uses two work areas with a 1.1:1 column ratio and a 48px gap; the gap becomes 24px below 1100px. Detail, mission sessions, and portfolio grids stack below 700px. Paired skill tiles stack below 360px.

The top header holds brand, Discover, Dashboard, Portfolio, and current identity. On mobile, labeled navigation wraps to a second row. The own-profile link remains a visible 44px action even though its avatar shrinks to 30px. The identity selector is a simple local-demo control, not authentication.

### Implemented routes and workflow

| Route | Student job |
| --- | --- |
| `/` and `/discover` | Search names/skills, combine category filters, compare real candidates |
| `/students/[id]` | Inspect a profile, reciprocal value, score components, and request state |
| `/dashboard` | Review incoming/sent requests and open accepted or completed exchanges |
| `/missions/[id]` | Read both learning directions and record shared progress |
| `/portfolio` | Read completed exchanges from the current student's perspective |
| `/profile/new` | Create a minimal local profile with name, one offered skill, and one desired skill |

Minimal profile creation was added after the core exchange loop. It uses existing skill choices, rejects identical offered/desired skills, and does not collect proficiency, availability, goals, or style. Those unprovided score components contribute zero. Full onboarding and profile editing remain out of scope.

## Elevation & Depth

Tonal panels do most of the work. Student cards are bordered at rest; hover adds a soft, low-opacity shadow. Decorative skill tiles use a quiet offset shadow and rotation inside their clipping area. The sidecar records exact source shadow and motion values.

Primary navigation and buttons transition background/color/shadow over 150ms. Student cards transition shadow over 180ms. Reduced-motion CSS disables transitions and animations. The app contains no scroll hijacking, WebGL scene, or cinematic pinned sequence.

## Shapes

The source radii are in the frontmatter. Large rounded stages and cards carry the reference's soft character. Regular buttons and search fields have compact rounded corners; category chips and badges are pills. Skill tiles use a small rounded rectangle rather than a photo or illustrated person. Input boundaries remain visible. Focus uses a violet 3px outline with a 4px offset; the search wrapper uses its own 2px focus-within outline.

## Components

### Buttons, fields, and navigation

Primary and secondary buttons share 12px by 20px padding and a 44px minimum height. Their text is 13px, weight 650. Disabled buttons use opacity 0.55 and a not-allowed cursor. The search input has a 48px minimum height, a clear-search control when populated, and 16px text on mobile. Profile fields have visible labels and 12px padding; the form sits on a soft neutral panel.

Selected category chips use navy with white text. They wrap rather than scroll horizontally. Current navigation uses both navy text and a violet underline, with `aria-current`. The own-profile action is labeled for assistive technology.

### Student cards and paired skill tiles

A student card contains artwork, identity, labeled offered/desired skills, compatibility points, a match reason, all six score components, and a View exchange link. Reciprocal candidates get a text badge. The current student is excluded from the candidate list but can inspect their own profile; no self-request action appears.

The paired tiles explicitly label **You teach** and **You learn**, with a small exchange icon between them. They are used in detail and mission headers. Available evidence supplies the skill names; missing reciprocal overlap is stated rather than invented.

### Requests and dashboard

Pending incoming requests provide Accept request and Reject. Sent requests show their pending state. Reviewed exchanges show a state label and an Open mission link when a mission exists. The same request record drives both students' views. The adopted demo policy blocks duplicates in either direction and offers no resend, withdrawal, or retry after rejection.

### Mission and portfolio

A mission displays four sessions, two per teaching direction, each with an exercise, plus a deliverable. Both participants may mark any session complete as shared progress; other students may not. A participant can explicitly complete the mission only after all four sessions are complete. AI never changes these states. Completion is idempotent and creates one portfolio entry for each participant.

The deterministic template is immediately usable. An optional Gemini enhancement supplies content only, uses server-held configuration, and does not block the exchange. Display Standard learning plan or Personalized learning plan; do not expose provider diagnostics in the student workflow. A late enhancement cannot replace completed session content or reset progress.

Portfolio cards show actual completed mission metadata, both skill directions, partner, deliverable description, and stored date formatted for Asia/Karachi. The typographic cover does not pretend to be an uploaded artifact or an external certificate.

### Future cinematic journey — waiting for user start

**Not implemented. Current UI is frozen by the user's latest instruction.** Core completion alone does not authorize this phase. Start only after the orchestrator confirms the core exchange loop and the user explicitly says to begin UI changes.

The pinned reference supplies two connected scenes: a large left-aligned message beside a fan of overlapping rounded profile cards, followed on normal scroll by a community scene with two arcs of smaller profiles around a centered message. Use actual stored student records, clearly distinguishing seeded demo students from profiles created in this browser. The current model does not prove authenticated registration or a global community.

Plan the showcase as an isolated optional `/journey` surface first. Keep `/discover`, student detail, dashboard, missions, portfolio, and their controls intact. The narrative leads into the working Discover flow; it never replaces comparison, scoring evidence, or request actions with motion. Full scene choreography, real-data mapping, responsive behavior, performance bounds, ownership, and activation checks are in [.docs/cinematic-plan.md](.docs/cinematic-plan.md). No current source token or component behavior is changed by this future plan.

### Feedback, empty states, and demo controls

Saved actions announce through persistent state and a polite live message. Storage failures show an alert and do not claim saved success. No-results views offer Clear filters. Missing records offer a working return link. Empty portfolio content explains how a completed mission will appear. Demo controls contain the working profile-creation link and a reset action with explicit confirmation.

Use [the interactive flow guide](.docs/ux-flow.html) for the acceptance journey, request branches, and deterministic matching rules. It is documentation rather than an app prototype.

## Do's and Don'ts

### Do:

- **Do** carry the neutral stage, violet actions, Manrope type, and paired skill motif across new screens.
- **Do** keep all six score components and missing-evidence reasons visible beside each match.
- **Do** preserve explicit user actions, shared session progress, the four-session completion gate, and refresh persistence.
- **Do** label local-demo data and use real stored completion metadata.
- **Do** manually verify responsive rendering, keyboard access, contrast, and the full exchange loop when a browser becomes available.

### Don't:

- **Don't** fabricate scores, probabilities, reviews, testimonials, portfolio images, or certification.
- **Don't** let AI score matches or accept, reject, or complete any exchange state.
- **Don't** add pricing, subscriptions, chat, calendars, full onboarding, or an AI assistant from the reference's visual cues.
- **Don't** claim visual verification from source inspection alone.

Review limitations not canonized as new rules: decorative uppercase mini-captions exist in the artwork and summary; they are not a reusable eyebrow-heading pattern. Some incidental labels and controls remain smaller than the desired 14px/44px targets, including the identity selector's 32px minimum height. These are source observations, not a blanket accessibility approval. No application edits or rendered verification were performed in this documentation pass.
