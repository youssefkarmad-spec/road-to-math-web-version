# Road to Math Web Version

A gamified math learning web application rewritten from the Android Kotlin/Compose project into **React (Vite) + Express + TypeScript**, supporting **Arabic (RTL)**, **French**, and **English**.

## Features

- **Onboarding & Placement Test**: 3-step profile setup (name, age group, daily XP goal) and an optional 8-question placement test that unlocks the appropriate starting level.
- **Learning Road (3 Active Worlds, 15 Levels)**: S-curve progression with worked examples, 5 learning stages (Learn, Understand, Practice, Challenge, Mastery), and 7 interactive exercise types (multiple choice, numeric input, true/false, fill-in-the-blank, find-the-mistake, match pairs, arrange steps). Upcoming worlds 4–10 are previewed.
- **Mistake Review**: Automatic logging of missed exercises with retry verification (+5 XP, +8 coins, +1 heart) and optional streaming AI explanations.
- **Play Arcade**:
  - **60-Second Speed Run** with combo counter and progressive difficulty.
  - **Boss Battles** for Worlds 1–3 with boss HP vs. player hearts and rewards.
- **PIKO AI Tutor**: Real-time streaming chat and mistake explanations powered server-side by the Gemini API (`@google/genai` Interactions API).
- **Math Shop & Hero Profile**: Buy and equip PIKO hats, 7 visual color themes (including dark midnight mode), hearts refills, view Math Power breakdown, 4 hero stats, and unlock 10 titles.
- **Weekly Leaderboard**: Daily, Weekly, and Level tabs with a top-3 podium and 20-learner division.
- **Progress & Preferences**: Streaks, 7-day daily streak bonus, daily missions, 14-day activity calendar, 14 achievements, language switcher (AR/FR/EN), dark mode, sound effects, and haptics.

## Persistence & Backend Notes

- User profiles, progress, reviews, achievements, and preferences are persisted locally in `localStorage` (`road_to_math_state_v1`). The original Android Firebase cloud sync and Google Sign-In are replaced with a local profile flow so the app works immediately in the browser.
- The **PIKO AI Tutor** requires `GEMINI_API_KEY` set on the server environment (see `.env.example`).

## Development

```bash
npm install
npm run dev
```

Runs the Express server with Vite middleware on `http://localhost:3000`.

## Build & Lint

```bash
npm run build
npm run lint
```
