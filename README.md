<p align="center">
  <img src="assets/images/xplan-logo.png" alt="XPlan logo" width="140" />
</p>

<p align="center">
  <img src="assets/images/xplan-wordmark.png" alt="XPlan" width="320" />
</p>

<h1 align="center">XPlan</h1>

<p align="center">
  <strong>Plan smarter. Miss less.</strong><br />
  An AI-powered trip & outing planner built with React Native + Expo.
</p>

<p align="center">
  <a href="https://github.com/Somnath-sanu/XPlan">GitHub</a> ·
  Open source · Safe to sideload
</p>

---

## Why XPlan?

Before a trip, trek, office outing, or weekend escape, it’s easy to forget the important stuff.

**XPlan** fixes that. Tell the AI where you’re going — it researches the context and builds a plan: what to pack, what to prep, and what sits at high vs low priority so nothing critical slips through.

Alongside AI planning, XPlan is a full companion for everyday tasks: lists, priorities, categories, due times, and insights.

<p align="center">
  <img src="assets/images/planner-hero.png" alt="XPlan planner board illustration" width="520" />
</p>

---

## Features

### 1. List — your living checklist

Track items with name, category, quantity, priority, and completion status. Clear what’s done, bump quantities, and keep everything in one place.

<p align="center">
  <img src="assets/images/list-empty.png" alt="Checklist / list empty state" width="220" />
</p>

### 2. Planner — build your board

Add reminders with category, optional quantity, priority, and due time. See pending count, high-priority items, and total units at a glance.

### 3. Insights — pulse on what matters

Get a quick read on what’s pending and what needs attention before you head out.

<p align="center">
  <img src="assets/images/insights-decor.png" alt="Insights analytics illustration" width="260" />
</p>

### 4. AI Plan — chat your destination

Describe where you’re going. XPlan’s AI researches and generates a prioritized packing / prep plan, then can sync items into your list under the **AI Planner** category.

Categories cover travel and life: Packing, Transport, Lodging, Itinerary, Documents, Groceries, Work, Gym, Study, Health, and more.

---

## Screens at a glance

| Tab | What you do |
| --- | --- |
| **List** | Manage checklist items, priorities, quantities |
| **Planner** | Add new tasks with category, urgency, due time |
| **Insights** | See pending / priority pulse |
| **AI Plan** | Chat → researched plan → items on your board |

Sign in with Google or GitHub (Clerk SSO). No email/password flow.

<p align="center">
  <img src="assets/images/auth-accent.png" alt="Auth / insights accent art" width="240" />
</p>

---

## Tech stack

| Layer | Choice |
| --- | --- |
| App | Expo 57, Expo Router, React Native |
| Styling | NativeWind v4, HSL design tokens |
| Auth | Clerk (Google / GitHub SSO) |
| Database | Neon PostgreSQL + Drizzle ORM |
| State | Zustand (client-only) |
| AI | Vercel AI SDK + Google Gemini (`gemini-2.5-flash`) |
| API | Expo Router API routes (`src/app/api/**/+api.ts`) |

---

## Getting started

### Prerequisites

- Node.js 20+
- Neon database
- Clerk application (SSO providers enabled)
- Google Generative AI API key (for AI Plan)

### 1. Install

```bash
npm install
```

### 2. Environment

Create a `.env` (or `.env.local`) with:

```env
DATABASE_URL=postgresql://...
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
GOOGLE_GENERATIVE_AI_API_KEY=...
# Optional in production / device builds:
# EXPO_PUBLIC_API_BASE_URL=https://your-deployed-api-host
```

### 3. Push the schema

```bash
npm run db:push
```

### 4. Run

```bash
npx expo start
```

Then open Android, iOS, or web from the Expo CLI.

| Command | Purpose |
| --- | --- |
| `npx expo start` | Dev server |
| `npm run android` / `npm run ios` | Native builds |
| `npm run web` | Web (SSR — `web.output: "server"`) |
| `npm run db:push` | Push Drizzle schema to Neon |
| `npm run lint` | Lint with Expo ESLint |

---

## Project structure

```text
src/
  app/                 # Expo Router screens + API routes
    (auth)/            # Sign-in + SSO callback
    (tabs)/            # List, Planner, Insights, AI Plan
    api/               # items + chat API handlers
  components/          # UI (planner, toast, backgrounds, …)
  lib/server/db/       # Drizzle schema + Neon client
  store/               # Zustand store
  types.ts             # Item, Priority, Category, …
assets/images/         # XPlan brand + screen art
```

Path alias: `@/*` → `./src/*`

---

## Download & trust

This project is **open source**. If you install a release APK, Android may warn about sideloaded apps — that’s expected.

- Review the code here: [github.com/Somnath-sanu/XPlan](https://github.com/Somnath-sanu/XPlan)
- Prefer building from source with the steps above if you want full control

---

## Brand

<p align="center">
  <img src="assets/images/xplan-logo.png" alt="XPlan mark" width="96" />
  &nbsp;&nbsp;&nbsp;
  <img src="assets/images/xplan-wordmark.png" alt="XPlan wordmark" width="200" />
</p>

App name: **XPlan** · Repo slug historically: `grocify` · Package: `com.shanu1111.grocify`

---

<p align="center">
  Built to help you show up prepared — wherever you’re going.
</p>
