# Shiftsure (proof of concept)

An AI copilot for gig workers who run Uber, Lyft, DoorDash and Instacart side by side. It tells them
which app to open and where, plans their week from their own trips, tracks their standing on every
app, and writes their appeal if they're deactivated.

This POC has a landing page for workers, an investor pitch, and an example dashboard. All data is
made up and deterministic, frozen at Thursday, December 10, 2026, 5:30 PM in Seattle.

## Run it

```bash
npm install
cp .env.example .env.local   # optional: add a Claude API key to turn on the AI features
npm run dev
```

Then open:

- http://localhost:3000 for the landing page
- http://localhost:3000/pitch for the investor pitch
- http://localhost:3000/start to sign up as a new worker and land in your own dashboard
- http://localhost:3000/demo for the dashboard (the finished example account, Sam, until you sign up)

**AI features.** Without credentials, every AI feature runs in demo mode: prepared answers built
from the same numbers. To use Claude, set `ANTHROPIC_API_KEY` in `.env.local`. If you've signed in
with `ant auth login`, you can set `SHIFTSURE_USE_CLAUDE=1` instead. Restart the server after
changing either one. In demo mode, reading a real screenshot shows an error; the sample screenshot
still works.

## What's where

| Path | What it is |
|---|---|
| `app/page.tsx` | Landing page for workers: features and the income plan |
| `app/start/` | Sign-up in six steps: account (demo code 246810), apps, how each connects, connect, history import, alerts |
| `app/pitch/` | Investor pitch, 11 chapters, with a market model the reader can adjust |
| `app/demo/` | Example dashboard: Today, Ask Shiftsure, Weekly plan, Standing, Best times, Busy areas, Evidence log, Connections, I was deactivated |
| `app/demo/_components/` | Interactive pieces (client components), in-memory state, and the AI status hook |
| `app/api/` | `ask`, `read-screenshot`, `appeal` (Claude, with demo fallbacks) and `status` |
| `lib/ai.ts` | The Claude calls: structured outputs, guardrails, and the demo fallback for each |
| `lib/demo/context.ts` | The brief of the worker's numbers that the copilot answers from |
| `lib/demo/plan.ts` | The weekly income plan: switch an app, move weak hours, keep strong ones, protect standing |
| `lib/demo/appeal.ts` | Appeal pack data and the template letter |
| `lib/demo/trips.ts` | 90 days of generated trips, plus best times, rankings, earnings and clock-hour rates |
| `lib/demo/standing.ts` | Tracked numbers, the rules library, and the plain-code rules engine that produces alerts |
| `lib/demo/demand.ts`, `core.ts`, `laws.ts` | Busy-area patterns; platforms, areas and formatting; Seattle and Washington deactivation rights |
| `reports/`, `research_notes/` | Feasibility research on data sources, platform terms, laws and privacy |

## How the AI is used

Plain code computes every number: earnings per hour, standing against each rule, alerts and the
weekly plan. Claude (`claude-opus-5-5`) does the reading and the writing:

- **Ask Shiftsure** answers questions from a brief of those numbers, and returns the facts each
  answer rests on, labeled by source.
- **Screenshot reading** reads ratings screens. The worker confirms each number before it counts.
- **Appeal writing** answers the platform's deactivation message using the worker's record,
  evidence and local law.

Every call uses structured output, so the app gets typed data back. Refusals fall back to another
model on the server, and failures fall back to demo mode with a notice.

## What's real and what's simulated

- **Real logic:** rankings, the best-times grid, the weekly plan, the rules engine (near a line,
  out-of-date screenshot, trends, disputable events), DoorDash's completion-rate outlook over its
  last-100 window, the template appeal letter, and the Claude calls when credentials are set.
- **Simulated:** trips, ratings and demand patterns, the Argyle connection (nothing connects), and
  the text-message code at sign-up. Every new worker gets the same made-up trip history; the
  dashboard shows only the apps they added. The sign-up is kept in this browser's local storage,
  and "Start over" in the dashboard clears it.
  The weekly plan tests two changes, where the real planner would test every hour against every app.
- **Needs confirming before real use:** which fields Argyle returns for each platform; DoorDash's
  completion minimum (90% vs 80%); every legal summary and appeal template (lawyer review); the
  market inputs on the pitch page; and the competitor comparison.

Design: road-sign palette (guide-sign green, lane yellow, stop red, asphalt, concrete) and Overpass,
a typeface based on US highway lettering.
