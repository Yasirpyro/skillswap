# Backend verification

Verified on 2026-12-15. Current UI was not changed.

## Gemini 3.5 Flash-Lite

- The configured key in `.env.example` is read correctly by the server-only settings parser. No key value was logged, copied into a client file, or returned by an endpoint.
- A direct minimal request to `gemini-3.5-flash-lite` returned HTTP 200 with a candidate.
- The first exact structured mission request received HTTP 503 `UNAVAILABLE`: the model reported temporary high demand. The route retained its deterministic template.
- Added one retry for transient provider 5xx responses. Both attempts share one ten-second abort budget. Authentication, quota, schema, and other 4xx failures are not retried.
- Set minimal thinking and aligned the provider's JSON string bounds with the existing Zod validation.
- The updated exact request returned HTTP 200, `STOP`, and valid content.
- The running local `POST /api/mission` then returned `source: gemini` with four sessions in approximately 2.1 seconds.
- Focused mocked checks passed for no-key fallback, two-attempt shared-budget 503 fallback, non-retried 429 fallback, and rejection of invalid AI state/score fields.

This is successful live mission generation, not just a template fallback. Temporary provider demand can still cause a later request to use the template, as intended.

## Data and deterministic logic

- Eight seeds remain present, including Python ↔ Graphic Design and the three intended reciprocal pairs.
- Required pair ranks first for Ayaan. Every seeded pair's score equals its six components and stays between 0 and 100.
- Existing request/mission checks remain valid: no self/duplicate requests; recipient-only review; four sessions across both directions; all four required before completion; one portfolio entry per participant; repeated completion adds no duplicate.
- Added nested runtime validation before restoring saved data. Missing student skill arrays and broken request/mission/portfolio references enter the existing reset/error path instead of crashing a page.
- Initial, accepted, and completed snapshots pass the guard. A completed snapshot passes after JSON serialization/restoration.
- Corrupt saved data is rejected without automatically overwriting the user's snapshot.
- `npm run typecheck` passed after the backend edits.

## Files changed

- `src/lib/model.ts`: deterministic stored-data shape/reference guard.
- `src/app/api/mission/route.ts`: bounded provider retry and constrained generation settings.

No frontend files were changed. Browser click-through and responsive visual verification remain the orchestrator's separate check.
