# Expo SDK 57 — read versioned docs before writing code
Read https://docs.expo.dev/versions/v55.0.0/ first.

## Stack
- **Framework**: Expo 57 + Expo Router (file-based routing)
- **Styling**: NativeWind v4 (`jsxImportSource: "nativewind"` in babel), HSL CSS variables via `global.css`
- **Auth**: Clerk (SSO only — Google/GitHub, no email/password)
- **DB**: PostgreSQL (Neon serverless) + Drizzle ORM, `drizzle-kit push`
- **State**: Zustand (client-only, no persistence)
- **Entrypoint**: `expo-router/entry` → `src/app/_layout.tsx`
- **Path alias**: `@/*` → `./src/*`

## Required env vars
```
DATABASE_URL=postgresql://...
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

## Commands
| Command | Purpose |
|---|---|
| `npx expo start` | Dev server |
| `npm run android` / `ios` | Native builds |
| `npm run web` | Web (SSR — `web.output: "server"`) |
| `npm run db:push` | Push Drizzle schema to Neon |
| `npm run seed:grocery` | Seed DB (creates raw `grocery_items` table, NOT the Drizzle `items` table) |
| `npm run lint` | Run `expo lint` (interactive setup if no eslintrc exists) |

## Architecture notes
- **API routes**: `src/app/api/**/+api.ts` — named exports `GET`, `POST`, `PATCH`, `DELETE`
- **Auth flow**: `useSSO()` → Clerk `startSSOFlow` → `setActive({ session })` → `sso-callback.tsx` redirects to `/`
- **API auth**: `verifyUser()` in `src/app/api/items/index+api.ts` — extracts Bearer token, verifies with `@clerk/backend`
- **3 tabs**: `(tabs)/index` (List), `planner`, `insights`
- **Types in**: `src/types.ts` (`Item`, `CreateItemInput`, `Priority`, `Category`)
- **Zustand store**: `src/store/store.ts` — `loadItems`, `addItem`, `updateQuantity`, `toggleCompleted`, `removeItem`, `clearCompleted`
- **DB**: `src/lib/server/db/schema.ts` (`items` table), `client.ts` (neon-http + drizzle)

## Known bugs
1. **`verifyUser` always throws**: `src/app/api/items/index+api.ts:80` checks `if (!decodedToken || decodedToken.sub)` — should be `!decodedToken.sub`. Currently rejects all valid tokens.
2. **Store calls wrong URL**: `clearCompleted` in store POSTs to `/api/items/clear-purchased` but the actual route is `/api/items/clear-completed`.
3. **Seed script mismatch**: `scripts/seed-grocery.cjs` creates a raw `grocery_items` table instead of using Drizzle schema's `items` table.
4. **Category hardcoded**: POST route in `index+api.ts` sets `category = "Demo"` ignoring the request body.
5. **Quantity form broken**: `PlannerFormCard.tsx` quantity state is never updated (no `onChangeText` handler wired).
