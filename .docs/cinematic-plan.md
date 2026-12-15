# SkillSwap cinematic journey — planned, not started

## Activation gate

The user requested a cinematic reference-inspired journey and explicitly said: **do not touch the current UI; wait until they say when to start**. This document is planning only. No route, component, CSS, animation dependency, image, or current navigation change is authorized by this plan.

Implementation needs both conditions: the orchestrator has confirmed the core request → accepted mission → completed sessions → two portfolio entries → refresh flow; and the user has explicitly told the team to begin the UI work. Core completion, available time, or this document's existence does not substitute for that instruction.

## Job, source, and destination

Help a student see themselves in a peer skill exchange, then enter the working marketplace. The journey uses the user's pinned 43-second reference video and latest two screenshots: oversized left-aligned sans-serif copy with a fan of artwork cards and handle bubbles; then two loose arcs of small rounded profiles surrounding a centered community message.

Keep SkillSwap's existing pale canvas, white stage, navy type, violet actions, rounded cards, and Manrope family. Use skill/profile material instead of reproducing the reference's artwork, brand, commerce, pricing, or fake memberships.

Proposed initial target: **an optional `/journey` page**, isolated from the existing task UI. Its working CTA goes to `/discover`. Keep `/` and existing direct app routes working during the preview. The orchestrator owns any later entry-route change within the user's eventual start instruction.

## Sequence and choreography

| Scene | Composition and real content | Motion after authorization | Next useful action |
| --- | --- | --- | --- |
| Arrival: a skill for a skill | Left-aligned “Your skills are your currency.” and a concise exchange explanation. On the right, 3–5 real student cards overlap in a loose fan. Name labels replace invented `@handles`. Offers and wants remain readable. | One gentle entrance: cards settle from a 24–36px offset with 0.06–0.10s stagger; rotation stays within ±6°. Headline is readable immediately. | Explore skill swaps → `/discover` |
| Meet the people | The page scrolls naturally into a centered “Find your people. Share your skills.” message. Unique stored profiles occupy upper and lower loose arcs with generous central whitespace, echoing the reference's community scene. | Scene-local progress moves cards no more than 48px and resolves rotation toward their final arc positions. No pinning or artificial multi-screen scroll distance. Once the composition is settled, it stays still. | A clearly separate, stable View profile list below the artwork |
| Make the exchange real | Show the actual Python ↔ Graphic Design demo pair, labeled Demo exchange, with the existing paired skill vocabulary. Reuse the deterministic match helper if displaying a score; otherwise omit the score from this narrative. | Small once-only reveal; no animated score count-up or simulated acceptance/completion. | View Sara's profile → `/students/sara`, or Discover if records are unavailable |
| Handoff | A short statement explains that accepting an exchange creates a learning plan. Show no fabricated completed work. | No additional spectacle; give the page a quiet close. | Explore skill swaps → `/discover` |

Keep sections in normal document flow. Treat the fan and arc compositions as illustrations of real profiles, with a stable accessible list supplying equivalent information and links. Do not put changing-position request buttons inside the animation. The showcase does not send requests, switch identities, change scores, or complete anything.

## Exact data mapping and truth

- Read `students` from the existing app store. Use `id` as the stable React key, `name` as the visible identity, `initials` and `color` as avatar material, and actual `offers` / `wants` as card labels. There is no portrait, username, verified status, registration timestamp, or online-presence field; do not invent any.
- Identify seeded records by membership in the current `seedStudents` ID set. Label them **Demo student**. Other stored records are **Local profile**. “Registered users” means profiles created in this browser for this MVP; it must not imply an authenticated shared service.
- Derive any displayed count from the store. Prefer “8 demo students · N local profiles” with computed values rather than “Join thousands” or an unexplained total.
- Use each selected profile only once per community scene. Split the selected set into upper and lower groups in a stable order. Do not duplicate people to fill an arc or inflate the apparent community.
- Include local profiles first in the showcase when present, then fill available slots with seed records. Within each group, preserve stored order. Hero fan: at most 5 unique records. Community scene: at most 12 unique records. Additional real profiles remain accessible through Discover; report “Showing 12 of N local/demo profiles” only when the cap is reached.
- A single profile appears as one centered card with a link. Zero profiles get an honest empty message and a working create-profile or Discover action. Do not fabricate filler profiles. Long names and skills wrap; the art layout yields before essential labels do.
- The reference's handle bubbles become decorative name labels derived from real `name` values. No fake social handles. Existing skill artwork can be reused after authorization; no copied portraits or generated student photos are required.

## Responsive and accessible behavior

Desktop (1100px+): use the left copy / right fan arrival scene and two loose community arcs. Keep the stable navigation and CTA outside all transforms. Headline fits two or three lines without covering cards.

Tablet (700–1099px): reduce the hero fan to three cards and lower displacement. Community profiles form two balanced rows. Keep names and skill labels in the stable list.

Mobile (below 700px): stack headline, action, and a compact static fan; use a simple two-column profile grid instead of arcs. No horizontal scroll, pinning, parallax, or scrub on touch layouts. At 320px and 200% zoom, cards and links reflow. Hover is never required.

With `prefers-reduced-motion`, render the final static layout with all content visible and all transforms/entrance delays disabled. Keyboard and screen-reader order follows the document, not visual card placement. Decorative moving copies are `aria-hidden` and noninteractive; the equivalent stable profile list contains meaningful links. Do not repeat names through live regions on scroll. Focus rings remain visible and cannot be clipped by the stage. If JavaScript fails, the readable narrative and direct Discover link remain available; the client-stored profile gallery may show a neutral loading/availability message rather than invented server data.

## Implementation and performance boundary

Use the cinematic-scroll-storytelling skill for timing discipline, stagger, and scene sequencing. Its vocabulary is a menu, not a requirement to add every effect. For this MVP, preserve native scrolling: no Lenis layer, preloader, global animation ticker, custom cursor, blur-to-read copy, looping marquee, WebGL, or pinned scene.

Start with a complete static page. Use CSS transforms/opacity and one small scene-scoped observer/progress controller. Add `will-change` only while a scene is active and remove it afterward. Pause work outside the viewport. Clean up observers/listeners on unmount. No animation dependency is installed during planning. A scoped GSAP dependency is only an implementation option if native/CSS choreography cannot meet the approved motion brief within the remaining time.

Avoid animated layout properties (`top`, `left`, `width`, `height`) and per-frame React state. Reserve card dimensions to prevent layout shifts. Use existing local font assets. With no new photographic assets, there is no image-download dependency or generated-image budget. Refresh scene measurements after fonts/layout settle without continuously measuring every card on scroll.

## Ownership and validation when released

- **Design Agent:** this document, the future section in `design.md`, and later design work only when the orchestrator relays the user's explicit start. No current app writes.
- **Orchestrator:** activation gate, frontend integration, any new showcase component/styles/route, live server, `progress.md`, and final end-to-end verification.
- **Backend Agent:** model, seed, matching, mission, and API correctness. The showcase consumes existing records and does not require backend redesign.

After authorization, implement static structure, then fan entrance, then the community transition, then reduced-motion/mobile behavior. Preserve a direct route into the app throughout. If time becomes short, ship the static showcase or omit it; never sacrifice the core exchange loop for motion.

Validation must include desktop, 768px, 390px, and 320px; keyboard navigation; reduced motion; long/local profile names; zero/one/many profiles; real counts and labels; ordinary browser scrolling; no layout shift or scroll trap; and the full core exchange flow after integration. Current browser automation was unavailable, so this plan claims no rendered, motion, accessibility, or device verification.

**Current status: ready as a plan; UI implementation is waiting for the user's explicit go-ahead.**
