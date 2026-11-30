# portfolio-v2

Engineering foundation for a personal software developer portfolio hosted on GitHub Pages.

## Overview

This repository contains the Phase 0 engineering setup and Phase 1 content/information architecture for a static, client-side portfolio built with React, TypeScript, Vite, and Tailwind CSS. Visual design and UI sections will be implemented in subsequent phases.

## Tech Stack

- **React** (`19.x`) — UI rendering
- **TypeScript** (`7.x`, strict mode) — Static typing
- **Vite** (`8.x`) — Dev server and production bundler
- **Tailwind CSS** (`4.x` via `@tailwindcss/vite`) — Utility-first styling
- **Lucide React** — Iconography
- **Motion** (`motion/react`) — Animation primitives (configured with user reduced-motion respect)
- **Oxlint** — Linting

## Local Development Setup

### Prerequisites

- Node.js `v22+` (verified on `v22.22.0`)
- npm `10+` (verified on `10.9.4`)

### Installation

```bash
npm install
```

### Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Vite development server |
| `npm run typecheck` | Run strict TypeScript project-reference checks (`tsc -b`) |
| `npm run lint` | Run `oxlint` across the codebase |
| `npm run build` | Run TypeScript checks and build production static assets to `dist/` |
| `npm run preview` | Preview the production build locally under the configured base path |

## Project Structure

```text
portfolio-v2/
├── docs/
│   ├── PHASE_1_ARCHITECTURE_STRATEGY.md
│   └── PORTFOLIO_CONTENT_AUDIT.md
├── public/
│   └── favicon.svg
├── src/
│   ├── data/
│   │   ├── experience.ts
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   ├── seo.ts
│   │   └── skills.ts
│   ├── lib/
│   │   └── content.ts
│   ├── styles/
│   │   └── index.css
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.tsx
│   └── main.tsx
├── .gitignore
├── .oxlintrc.json
├── AGENTS.md
├── index.html
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## GitHub Pages Hosting Considerations

- **Target repository:** `https://github.com/Sumit-Sha-DEV/portfolio-v2`
- **Expected URL:** `https://sumit-sha-dev.github.io/portfolio-v2/`
- **Base path:** `vite.config.ts` sets `base` to `/portfolio-v2/` during production builds (`command === 'build'`) and `/` during local development (`npm run dev`).
- **Overriding `base`:** If the repository name changes or a custom root domain is used, override the path via the `VITE_BASE_PATH` environment variable (for example, `VITE_BASE_PATH=/ npm run build`) or update `DEFAULT_PAGES_BASE_PATH` in `vite.config.ts`.
- **Static-only constraint:** The application runs completely in the browser with no backend or server-side rendering. Public assets must use `%BASE_URL%` in `index.html`, static imports in `src/`, or `import.meta.env.BASE_URL` in TypeScript.

## Deployment Status

**Not deployed.** Automated GitHub Actions deployment and live GitHub Pages publishing have not yet been configured in this phase.
