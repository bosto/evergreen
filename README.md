# Evergreen AI Upgrade OS

An AI-native DevSecOps dashboard for Java/Spring Boot dependency upgrade governance. Evergreen visualizes CVE vulnerabilities, generates AI-driven upgrade plans, renders interactive dependency graphs, and presents diff patches for review — all scoped to a selected project.

## Features

- **Dashboard** — Health score, critical vulnerability counts, recent verifications, and AI recommendations
- **Issues** — Filterable vulnerability table with expandable rows showing AI reasoning per CVE
- **Plans** — AI-generated upgrade plan detail with steps, file changes, and risk scoring
- **Patches** — Side-by-side diff viewer with AI explanation of each change
- **Verification** — Step-by-step Maven verification runner with live log output
- **Dependency Graph** — Interactive ReactFlow graph with vulnerability severity overlay
- **AI Assistant** — Analysis summary and IDE prompt export

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI | React 19, Tailwind CSS, Lucide React |
| Graph | ReactFlow |
| State / Data | TanStack Query, Zustand |
| Language | TypeScript |
| Fonts | Geist (sans), JetBrains Mono |

## Getting Started

```bash
cd apps/web
npm install
npm run dev       # http://localhost:3000
```

Other commands:

```bash
npm run build     # Production build
npm run lint      # ESLint via next lint
npx tsc --noEmit  # Type check (run from apps/web/)
```

## Project Structure

```
apps/web/
├── app/                  # Next.js App Router pages
│   ├── dashboard/
│   ├── issues/
│   ├── plans/
│   ├── patches/
│   ├── verification/
│   ├── graph/
│   ├── ai/
│   └── settings/
├── components/
│   ├── graph/            # ReactFlow dependency graph
│   ├── layout/           # Sidebar, TopBar, ProjectTabs
│   └── ui/               # Badge, Button, Card, MetaPill
├── lib/
│   ├── api.ts            # API functions with mock fallback
│   ├── mock-data.ts      # Static mock data
│   └── utils.ts          # cn() utility
└── types/
    └── index.ts          # Shared TypeScript types
```

## Data Layer

`lib/api.ts` exports async functions (`getProjects`, `getIssues`, `getPlans`, `getVerification`) using a `fetchWithFallback` helper that targets `NEXT_PUBLIC_API_URL` (defaults to `/api`) and silently falls back to mock data on failure.

Currently, pages import directly from `lib/mock-data.ts`. To connect a real backend, replace those imports with calls to `lib/api.ts` and set `NEXT_PUBLIC_API_URL` in your environment.

## Design System

The app is dark-mode only. Design tokens are defined as CSS custom properties in `app/globals.css` and mirrored in `tailwind.config.ts`:

- **Backgrounds**: `bg-app` → `bg-surface-1` → `bg-surface-2` → `bg-surface-3` → `bg-surface-4` (dark to light)
- **AI accent**: `accent-ai` (`#6BE5C6` teal) — active nav, AI headers, primary actions
- **Severity**: `sev-critical` · `sev-high` · `sev-medium` · `sev-low`
- **Status**: `status-success` · `status-failed` · `status-warning` · `status-running` · `status-pending`
