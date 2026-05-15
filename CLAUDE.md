# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Evergreen AI Upgrade OS is an AI-native DevSecOps dashboard for Java/Spring Boot dependency upgrade governance. It visualizes CVE vulnerabilities, generates AI-driven upgrade plans, shows dependency graphs, and presents diff patches for review — all scoped to a selected project (e.g. `payments-platform`).

## Commands

All commands run from `apps/web/`:

```bash
npm run dev      # Start dev server (Next.js, port 3000)
npm run build    # Production build
npm run lint     # ESLint via next lint
```

There is no test suite configured. Type-check with `npx tsc --noEmit` from `apps/web/`.

## Architecture

> All file paths below are relative to `apps/web/` unless otherwise noted.

### Stack

Next.js 15 App Router · React 19 · TypeScript · Tailwind CSS · ReactFlow · TanStack Query · Zustand · Lucide React

### Layout shell

`app/layout.tsx` establishes the two-panel shell: a fixed 240px `<Sidebar>` and a right column with a sticky `<TopBar>` above `<main>`. The `dark` class is hardcoded on `<html>` — this is a dark-mode-only app.

### Routing

All routes live under `app/`:

| Route | Purpose |
|---|---|
| `/dashboard` | Health score, critical vulns, recent verifications, AI recommendations |
| `/issues` | Filterable vulnerability table with expandable rows showing AI reasoning |
| `/plans` | AI-generated upgrade plan detail (steps, file changes, risk score) |
| `/patches` | Side-by-side diff viewer with AI explanation |
| `/verification` | Step-by-step Maven verification runner with live log |
| `/graph` | Interactive ReactFlow dependency graph with vulnerability overlay |
| `/ai` | AI analysis summary + IDE prompt export |
| `/settings` | Settings stub |

Root `/` redirects to `/dashboard`.

### Data layer

`lib/api.ts` exports async functions (`getProjects`, `getIssues`, `getPlans`, `getVerification`) using a `fetchWithFallback` helper: it attempts `NEXT_PUBLIC_API_URL` (defaults to `/api`), and on any failure silently returns mock data from `lib/mock-data.ts`. Revalidation is set to 30s.

**Currently, pages import directly from `lib/mock-data.ts`** — the API functions are wired up but not yet called from page components. When connecting to a real backend, replace the direct mock imports in pages with calls to `lib/api.ts`.

### Types

All shared types live in `types/index.ts`:
- `Severity` — `CRITICAL | HIGH | MEDIUM | LOW`
- `StatusKind` — `SUCCESS | FAILED | WARNING | RUNNING | PENDING`
- `IssueStatus` — `OPEN | PATCHED | MERGED`
- `BadgeKind` — union of all three above (passed to `<Badge>`)
- Domain types: `Project`, `Issue`, `Plan`, `PlanStep`, `FileChange`, `Verification`, `VerificationStep`, `DependencyNode`, `DependencyEdge`, `StatTile`

## UI conventions

### Design tokens

Tokens are defined as CSS custom properties in `app/globals.css` and mirrored in `tailwind.config.ts`. Prefer Tailwind token classes over raw hex values where tokens exist; some existing code (e.g. `components/ui/Badge.tsx`) uses raw hex for colors not fully covered by tokens:

- Background layers: `bg-app` → `bg-surface-1` → `bg-surface-2` → `bg-surface-3` → `bg-surface-4` (darkest to lightest)
- Foreground: `fg-1` (primary) through `fg-4` (disabled)
- Borders: `border-1` through `border-3`
- AI accent: `accent-ai` (`#6BE5C6` teal) — used for active nav, AI card headers, primary actions
- Severity colors: `sev-critical` (#FF4D6D), `sev-high` (#FF8A3D), `sev-medium` (#F5C451), `sev-low` (#5CB8FF)
- Status colors: `status-success` (#4ADE80), `status-failed` (#FF4D6D), `status-running` (#5CB8FF)
- Fixed (patched) version numbers always render in `#4ADE80`
- Diff add/delete: `--diff-add-bg/fg` and `--diff-del-bg/fg` CSS variables

Two CSS custom properties exist only as variables (not Tailwind tokens) and must be referenced with `var()`: `--accent-ai-soft` and `--accent-ai-ring`.

### Core components

**`<Badge kind={BadgeKind} />`** — colored pill with a status dot. Covers all severity, status, and issue-status values. Accepts optional `pulse` prop (auto-applied for `RUNNING`).

**`<Card ai="Label" />`** — wraps content in a surface card. When `ai` prop is set (string or `true`), renders an AI gradient header with a sparkle icon and the label. Use `padding={false}` when the card contains a table.

**`<Button variant="primary|secondary|ghost|danger" size="sm|md|lg" icon={LucideIcon} />`** — standard button. `primary` uses the AI teal color.

**`<MetaPill>`** — inline monospace chip for metadata tags (strategy, CVE ID, type).

**`<ProjectTabs />`** — tab bar linking Issues → Plans → Patches → Verification → AI Assistant. Include at the top of project-scoped pages.

**`cn(...)`** from `lib/utils.ts` — the `clsx` + `tailwind-merge` utility. Use for all conditional class composition.

### Table styling

Use the global `.data-table` CSS class on `<table>` elements. This applies consistent monospace headers, row height (32px), border spacing, and hover state.

### Typography

- Sans: Geist (`var(--font-sans)`) — body and UI text
- Mono: JetBrains Mono (`var(--font-mono)`) — dependency names, versions, CVE IDs, commands, table headers

Font sizes are configured as Tailwind tokens in `tailwind.config.ts`: use `text-10`, `text-11`, `text-12`, `text-13`. Use `text-11` for dense table content, `text-12` for most body text.

### Animation

`pulse-dot` CSS class applies a breathing animation — used on the RUNNING status dot.

### DependencyGraph

`components/graph/DependencyGraph.tsx` is a ReactFlow canvas. `app/graph/page.tsx` loads it via `next/dynamic` with `ssr: false` (required because ReactFlow is browser-only). The graph page uses `-m-6` to break out of the standard `p-6` padding and fill the viewport.

## Adding a new page

1. Create `apps/web/app/<route>/page.tsx`
2. Add a `'use client'` directive if the page uses React state or hooks
3. Import `<PageHeader>` and `<ProjectTabs>` if it's a project-scoped view
4. Add the route to `NAV_ITEMS` in `apps/web/components/layout/Sidebar.tsx`
5. Data: import from `apps/web/lib/mock-data.ts` for now, or call functions from `apps/web/lib/api.ts`
