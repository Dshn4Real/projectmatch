# ProjectMatch

ProjectMatch is an AI-powered team formation platform for hackathons, startups, research, and open-source work. Builders swipe through AI-ranked candidates, assemble a balanced squad, get a synergy read on the team, and start collaborating in one flow.

## Problem Statement

Hackathon participants struggle to find balanced teams with complementary skills. People default to friends, random Discord pings, or scrolling static profile lists. That produces duplicate roles, missing stack coverage, and last-minute chaos — the team-formation problem is often harder than the product itself.

## Chosen Vertical

**AI Productivity / Collaboration Assistant**

ProjectMatch is a collaboration assistant: it ranks teammates, explains fit, and helps a squad go from idea to an execution-ready unit.

## Solution Approach

ProjectMatch combines **deterministic matching algorithms** with **Gemini AI analysis** to recommend optimal squads.

- A weighted scoring engine ranks candidates against a project’s skills, availability, experience, certifications, and interests.
- Discovery is a swipe deck so decisions stay fast.
- Squad rules enforce a 4-person cap, unique members, and no duplicate pending invites.
- Gemini (with a deterministic fallback) writes a qualitative synergy summary, strengths, and a recommendation on top of numeric coverage metrics.

## How It Works

```
User
 ↓
Project Creation
 ↓
Requirement Analysis
 ↓
AI Candidate Matching
 ↓
Swipe Discovery
 ↓
Squad Formation
 ↓
AI Squad Intelligence
 ↓
Collaboration
```

1. **User** opens ProjectMatch and works against an active project requirement.
2. **Project Creation** captures domain, stack, hours, and experience bar (`/projects/new`).
3. **Requirement Analysis** applies domain-specific weights (hackathons bias skills + availability; startups/research add experience and certifications).
4. **AI Candidate Matching** scores every builder (`src/lib/matchEngine.ts`, `POST /api/match`).
5. **Swipe Discovery** lets you pass or invite (`/discover`).
6. **Squad Formation** creates a squad, sends invites, and accepts/declines under capacity rules (`/api/squad/*`).
7. **AI Squad Intelligence** computes skill coverage, gaps, role diversity, and Gemini (or fallback) narrative (`/api/squad/synergy`).
8. **Collaboration** continues in squad chat once the team is active (`/messages`).

## Matching Logic

The engine never returns a “black box” percentage. Each candidate gets a breakdown plus “why matched” bullets.

**Factors**

- **Technical skill compatibility** — required skills vs. candidate skills, weighted by proficiency (Beginner → Expert).
- **Domain relevance** — weights change by Hackathon / Startup / Research / Open Source.
- **Experience** — years plus past shipped project count vs. the project floor.
- **Availability** — weekly hours vs. required commitment.
- **Role balance** — squad synergy penalizes duplicate primary roles and rewards cross-functional coverage.

Overall match scores are normalized to **30–99**. Squad readiness and skill coverage stay on a **0–100** scale.

## Features

- **AI Matching** — `src/lib/matchEngine.ts` ranks candidates so strongest-fit teammates surface first.
- **Tinder-style discovery** — swipe left/right in `src/components/discover/SwipeCardDeck.tsx`.
- **Candidate profiles** — skills, experience, and fit before you invite.
- **Squad formation** — invite, respond, 4-person cap, no duplicate pending invites.
- **Gemini synergy** — qualitative analysis with deterministic fallback if the API key is missing or the call fails.
- **Team chat** — in-app messages for active squads.

## Architecture

**Frontend:** Next.js App Router, React, Tailwind CSS, Framer Motion, GSAP.

**Backend:** Next.js API routes under `src/app/api` (match, squad create/invite/respond/synergy, chat, notifications). Persistence for the demo is in-memory server state plus `localStorage` on the client — no database.

**Gemini** is called only from `src/lib/gemini.ts`, imported by the synergy API route. The key never ships to the browser.

## Setup Instructions

**Prerequisites:** Node.js 18+ and npm.

```bash
npm install
cp .env.example .env.local
# add a real GEMINI_API_KEY, or leave the placeholder to use synergy fallback
npm run dev
```

The app is available at [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # ESLint (next/core-web-vitals)
npm test        # unit tests (Vitest)
```

## Environment Variables

Create `.env.local` in the project root (see `.env.example`):

```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Server-only key for squad synergy. Do **not** prefix with `NEXT_PUBLIC_`. |

## Security

- API keys are stored only server-side (`process.env.GEMINI_API_KEY` in `src/lib/gemini.ts`).
- Environment variables are loaded from `.env.local` / Vercel project settings, not from the client bundle.
- `.env` and `.env*.local` are gitignored; `.env.example` has no real secrets.
- No secrets are exposed in client components.
- API routes validate payloads: required IDs, string types, squad capacity (max 4), duplicate invites, chat length, and sender membership.

## Testing

- **Build validation** — `npm run build`
- **ESLint validation** — `npm run lint`
- **API testing** — Postman collection in `postman/ProjectMatch.postman_collection.json`
- **User flow testing** — create project → discover swipe → invite → squad synergy → messages
- **Unit testing** — `npm test` (match scoring, ranking, squad synergy, creation rules, invitation workflow, Gemini fallback)

Test files live in `tests/`.

## Accessibility

- Keyboard navigation (focusable controls, Escape to close profile modal, skip-to-content link)
- Reduced motion support (`prefers-reduced-motion` in `src/app/globals.css`)
- Responsive layouts (desktop nav + mobile top/bottom bars)
- Semantic HTML (`main`, `nav` with labels, `form` labels, dialogs with `aria-modal`)
- Accessible labels on icon buttons, logo home links, chat composer, and skill chips

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import at [vercel.com/new](https://vercel.com/new).
3. Next.js is auto-detected.
4. Add `GEMINI_API_KEY` under **Project Settings → Environment Variables**.
5. Deploy. Each push to the connected branch redeploys.

## Future Improvements

- Real authentication (session or OAuth) instead of the demo `user-self` identity
- Database persistence (replace in-memory server state and `localStorage`)
- WebSocket collaboration for live chat and invite status
- Verified developer profiles (GitHub/LinkedIn proof, not mock data)

## License

This project was built for the Prompt Wars hackathon.
