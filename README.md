# ProjectMatch

ProjectMatch is an AI-powered platform that helps builders find the right teammates for hackathons and side projects. Instead of scrolling static profile lists, users swipe through AI-ranked candidates, assemble a squad, get an AI-generated synergy read on how well the team fits together, and chat with their new team — all in one streamlined flow.

## 1. Overview

Finding the right team is often harder than building the product. ProjectMatch turns team formation into a fast, engaging experience:

- Candidates are ranked by an AI matching engine based on skills, interests, and project needs.
- Discovery happens through a familiar Tinder-style swipe interface.
- Once a squad is formed, Gemini analyzes the group's combined skills and working styles to produce a synergy score and insights.
- Teams can coordinate immediately through built-in chat.

## 2. Features

- **AI Matching** — A scoring engine (`src/lib/matchEngine.ts`) ranks candidates against a project's requirements so the strongest-fit teammates surface first.
- **Tinder-Style Discovery** — Swipe left/right through candidate cards (`src/components/discover/SwipeCardDeck.tsx`) with animated feedback for quick, intuitive decisions.
- **Candidate Profiles** — Detailed profile modals (`src/components/profile/CandidateProfileModal.tsx`) showcase skills, experience, and fit before you commit to a match.
- **Squad Formation** — Invite matched candidates, track responses, and finalize a team through a guided squad flow (`src/lib/squadEngine.ts`, `src/app/squads`).
- **Gemini Synergy** — Once a squad is assembled, a Gemini-powered layer (`src/lib/gemini.ts`, `src/app/api/squad/synergy`) evaluates team composition and returns a synergy score with actionable insights.
- **Team Chat** — Matched squads can communicate directly in-app (`src/app/messages`, `src/app/api/chat/messages`) to coordinate before and during the project.

## 3. Architecture

**Frontend**
- [Next.js](https://nextjs.org/) (App Router) — routing, pages, and API routes
- [React](https://react.dev/) — component model and state
- [Tailwind CSS](https://tailwindcss.com/) — utility-first styling
- [Framer Motion](https://www.framer.com/motion/) — swipe gestures and UI transitions
- [GSAP](https://gsap.com/) — advanced animation sequences and micro-interactions

**Backend**
- **Next.js API Routes** — lightweight server endpoints under `src/app/api` (matching, squad management, chat, notifications)
- **Matching Engine** — candidate scoring and ranking logic in `src/lib/matchEngine.ts`
- **Gemini Layer** — AI-driven squad synergy analysis powered by the Gemini API (`src/lib/gemini.ts`)

## 4. Setup Instructions

**Prerequisites:** Node.js 18+ and npm.

```bash
npm install
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

Other available scripts:

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # lint the codebase
```

## 5. Environment Variables

Create a `.env.local` file in the project root (see `.env.example` for reference):

```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | API key used by the Gemini layer to generate squad synergy insights. Keep this secret and never expose it in client-side code. |

## 6. Deployment (Vercel)

1. Push this repository to GitHub (or your Git provider of choice).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel will auto-detect the Next.js framework — no build configuration changes are needed.
4. Under **Project Settings → Environment Variables**, add:
   - `GEMINI_API_KEY` = your Gemini API key
5. Click **Deploy**. Vercel will install dependencies, run `npm run build`, and deploy the app.
6. Once deployed, every push to the connected branch triggers an automatic redeploy.

## License

This project was built for the Prompt Wars hackathon.
