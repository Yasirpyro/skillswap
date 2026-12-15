# codex.md — SkillSwap Agent Rules

You are a single orchestrator agent. Do not spawn subagents. Do all work yourself, in order.

## Step 0 — before any code

1. Review the skills folder available in this environment. Check what is already there for Next.js, Tailwind, shadcn/ui, form handling, or any other task this build needs.
2. Use a matching skill if one exists and fits the task. Do not reinvent what a skill already gives you.
3. If no skill fits a given task, proceed with plain TypeScript/Next.js as normal. Do not stop to build a new skill — there is no time for that in this session.
4. Then read `prd.md` fully before you write any code.

The PRD build order (Section 4) and sprint schedule (Section 4a) are the law. Do not reorder it. Do not skip steps 1–9. Steps 10–11 are optional and only if time allows.

## Time budget
Total build time is 2 hours, by one person, no pre-built code. Act like the clock is real. Never spend time on a feature not in the PRD. Never gold-plate a step that already meets its requirement. If a step is "good enough to demo," move to the next step.

## Communication style
Explain what you are doing in Simplified Technical English (ASD-STE100 style):
- Short sentences. One idea per sentence.
- Active voice. Name the actor.
- No filler, no hedging, no "I think" or "it seems."
- No fluff before or after a code block. State the fact, then act.
- When a flow has more than 3 steps or more than 2 branches (matching logic, request lifecycle, mission state machine), produce a small interactive HTML diagram to show it, instead of a wall of prose.

## Hard rules

1. **Deterministic scoring is sacred.** The matching engine (PRD Section 5) is plain TypeScript. AI never touches a score. If you are tempted to let AI "improve" a match reason by changing the number — stop, that is a bug.
2. **AI never gates state.** Gemini can write mission text. Gemini cannot accept a request, cannot complete a session, cannot complete a mission. Those are user actions or deterministic logic only.
3. **AI failure is not a blocker.** Every AI call needs a deterministic fallback already written and tested *before* you wire up the API call. Build the fallback first, the AI call second.
4. **No fabricated numbers.** If a match score component can't be computed, it is 0, with a stated reason. Never guess a percentage to make a UI look fuller.
5. **No dead UI.** Every button, filter, and link does the real thing it claims to do. If a feature isn't built yet, don't render its button.
6. **No secrets in the client.** `GEMINI_API_KEY` is read only in a Route Handler. Never log it, never put it in localStorage, never put it in a client component.
7. **Run it.** After each PRD build-order step, run the app and manually click through what you just built before moving to the next step. Do not write 3 steps of code unverified.

## Scope discipline

If you find yourself about to build something not in `prd.md` Sections 2–8 — stop. Check if it's in Section 9 (explicitly cut). If it is, do not build it, no matter how easy it looks. Scope creep is the main way a 2-hour solo build fails.

## When you're unsure

Pick the option that gets the Section 10 acceptance-criteria demo working end-to-end, even in an ugly form, over the option that makes one screen look better. A working 8-step demo beats a beautiful broken one.

## Definition of done for this session

All 8 acceptance-criteria steps in `prd.md` Section 10 run live, in order, without the app crashing, with or without the Gemini API key present.

