# SkillSwap

Your skills are your currency. A local student marketplace for reciprocal skill exchanges and shared learning missions.

## Participant

| Detail | Value |
| --- | --- |
| Name | Yasir Shaikh |
| Contact number | 03112442147 |
| University | Dawood University of Engineering and Technology |

## Project video

**Google Drive video link:** `[Paste the final Google Drive video link here]`

[Watch or download the 30-second SkillSwap demo](docs/video/skillswap-demo.mp4). It follows the real app from the cinematic landing page through a Python ↔ Graphic Design match, a shared mission, and the completed portfolio.

Music by [Sascha Ende](https://ende.app/en), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Run

```powershell
npm install
npm run dev
```

Open http://127.0.0.1:3000 for the cinematic introduction, or go directly to http://127.0.0.1:3000/discover. Requirements and decisions live in `PRODUCT.md`, `design.md`, and `.docs/`. `progress.md` records current implementation and verification status.

## Demo

1. View as Ayaan Ahmed, who offers Python and wants Graphic Design.
2. Open Sara Khan's exchange and send a request.
3. Use the header selector to switch to Sara. Accept the incoming request on Dashboard.
4. Open the mission. Both learning directions have two sessions and practical exercises.
5. Mark all four sessions complete, then complete the mission.
6. Open Portfolio. Switch back to Ayaan to see the other portfolio entry. Refresh to confirm saved progress.

Dashboard also supports rejection. Duplicate and self-requests are blocked. Use **Create profile** in the header to add a local student. The new profile appears in the landing page’s community section in the same browser. Local demo controls below the page allow a confirmed reset.

## Optional Gemini mission content

The model is `gemini-3.5-flash-lite`. Add the key to `.env.example`, as requested for this workspace:

```dotenv
GEMINI_API_KEY=your-key
GEMINI_MODEL=gemini-3.5-flash-lite
```

This workspace intentionally ignores `.env.example` because it may contain a real key. The server reads it on each mission request, so editing that file does not require a restart. Normal `.env.local` variables also work and take precedence; restart the server after changing `.env.local`.

Only the server Route Handler calls Google. The browser sends two skill names; the key never enters client code or localStorage. The saved deterministic plan is ready immediately after acceptance. Gemini can replace only the title, exercises, and deliverable before any session is completed. Missing keys, invalid output, timeouts, and provider/network failures retain the local plan. Existing missions are not regenerated when a key is added later; accept a new exchange to try Gemini.

## Matching and completion policies

Matching is plain TypeScript. Each scoring component uses its full PRD weight or zero. Proficiency requires both teachers' recorded levels to meet their partners' requested levels. Availability needs an exact shared slot. Goals and styles need normalized exact equality. Missing evidence contributes zero. Reciprocal pairs rank above all one-sided pairs regardless of score.

Either participant can mark shared sessions complete. All four sessions must be complete before either participant completes the mission. Completion adds exactly one entry for each student. Rejected requests stay in history; there is no resend action.

## Validation

```powershell
npm install
npm run typecheck
npm run build
npm run start
```

Open http://127.0.0.1:3000 in your browser to access the production build locally (`npm run typecheck` and `npm run build` only verify and compile the app without starting the server).

To build without disturbing the running dev server's output:

```powershell
$env:SKILLSWAP_BUILD_DIR='.next-verify'
npm run build
```

The production build, TypeScript, and direct domain checks passed. An isolated Chrome session verified profile creation, the exchange through both portfolios, persistence after refresh, and horizontal overflow at three smaller widths. Live Gemini mission generation returned validated content with four sessions. See `progress.md` for the verification record.

## MVP limits

Data stays in localStorage in this browser. This is a seeded demo with identity selection. New profiles have a name, one offered skill, and one desired skill from the demo taxonomy. Deliverables are descriptions. The MVP scope excludes authentication, a database, chat, payments, file uploads, and a contextual AI assistant.
