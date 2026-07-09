# williamsSupply - Product Overview

## Description
A React + TypeScript application scaffolded with Vite for the Williams Supply project. This is the frontend codebase for supply chain / inventory management functionality.

## Current State
- **Framework**: React 19 with TypeScript (strict mode)
- **Build Tool**: Vite 5 with `@tailwindcss/vite` plugin (Tailwind v4)
- **State Management**: Zustand for client-side stores (`src/stores/`)
- **Styling**: Tailwind CSS v4 via Vite plugin; custom CSS tokens in `src/index.css`
- **Testing**: Vitest with jsdom environment, setup in `tests/setup.ts`
- **Linting**: ESLint 9 with `@typescript-eslint`
- **Component Structure**:
  - `src/components/ui/` — reusable UI primitives (Button, Card)
  - `src/hooks/` — custom React hooks (useAuth stub)
  - `src/stores/` — Zustand stores (counterStore pattern example)
  - `src/lib/` — shared utilities (`cn()` class joiner)
  - `src/types.ts` — shared TypeScript types (AppUser interface)

## Architecture Notes
- No router dependency yet (pages are not split). Add `react-router-dom` when multi-page routing is needed.
- Auth hook (`useAuth`) is a stub — wire up to your chosen auth provider when ready.
- Tailwind v4 uses a CSS-first configuration approach; no `tailwind.config.js` file required.
- The `@/*` path alias maps to `src/` for cleaner imports.

## Running Locally
```bash
npm install
npm run dev    # starts Vite dev server on port 5173
npm run build  # production build to dist/
npm run test   # runs Vitest
npm run lint   # runs ESLint
```

## Branch Strategy
- Main branch: `main`
- Feature branches: `feat/<name>`
