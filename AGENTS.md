# AGENTS.md — Portfolio Engineering Guidelines

This document is the persistent engineering reference for all contributors and coding agents working on `portfolio-v2`.

---

## 1. Project Identity

`portfolio-v2` is a personal software engineering portfolio designed to secure remote development roles, including:

- Full Stack Developer
- React Developer
- Next.js Developer
- Frontend Developer
- JavaScript / TypeScript Developer
- Software Engineer

The portfolio must demonstrate genuine engineering capability, architectural clarity, sound technical decision-making, production experience, and professional credibility. It must never feel like a generic portfolio template or rely on fabricated metrics.

---

## 2. Technology Stack

- **UI Library:** React 19
- **Language:** TypeScript (strict mode enabled; `oxlint` configured with `typescript/no-explicit-any`)
- **Build Tool:** Vite (with `@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` plugin, configured via CSS `@import "tailwindcss";` — do not mix Tailwind v3 config patterns)
- **Icons:** `lucide-react`
- **Animation:** `motion` (`motion/react`, configured with `<MotionConfig reducedMotion="user">`)
- **Linting:** `oxlint`
- **Hosting Target:** GitHub Pages (static hosting only, deployed via GitHub Actions)

Constraints:
- Do **not** introduce a backend or server-side runtime.
- Do **not** switch to or introduce Next.js.
- Do **not** add UI component libraries, state-management libraries, or extra dependencies unless clearly justified.

---

## 3. Architecture & Directory Conventions

### Current Baseline
```text
portfolio-v2/
├── docs/
│   ├── PHASE_1_ARCHITECTURE_STRATEGY.md  # Positioning, IA, SEO, routing & design strategy
│   ├── PHASE_2_PROJECT_EVIDENCE_MATRIX.md # Project candidate evidence & metrics audit
│   ├── PHASE_2_USER_VERIFICATION.md      # Actionable user verification checklist
│   └── PORTFOLIO_CONTENT_AUDIT.md        # Internal factual audit (never expose in UI)
├── public/                 # Static public assets served relative to Vite base URL
├── src/
│   ├── data/               # Typed portfolio content sources (profile, skills, experience, projects, seo)
│   ├── lib/
│   │   └── content.ts      # Public-safe content selectors & base-aware asset helper
│   ├── styles/
│   │   └── index.css       # Tailwind CSS v4 entry and global base rules
│   ├── types/
│   │   └── portfolio.ts    # Strict TypeScript domain & verification types
│   ├── App.tsx             # Root application component
│   └── main.tsx            # React DOM entry point
├── index.html              # HTML shell (uses %BASE_URL% for public assets)
├── vite.config.ts          # Vite, Tailwind, alias (@/), and GitHub Pages base config
├── tsconfig.json           # TypeScript project references
├── tsconfig.app.json       # Strict browser/app TypeScript config
├── tsconfig.node.json      # Strict Node/Vite config TypeScript config
├── .oxlintrc.json          # Oxlint rules
├── AGENTS.md               # Persistent engineering instructions
└── README.md               # Project overview and local setup
```

### Target Feature Organization
As portfolio sections and case studies are built, organize `src/` cleanly without creating empty placeholder folders prematurely:

- `src/assets/` — Imported images, diagrams, and static media processed by Vite
- `src/components/layout/` — Global shell, navigation, header, footer, section wrappers
- `src/components/ui/` — Reusable, domain-agnostic UI primitives
- `src/data/` — Strongly typed, data-driven content (projects, case studies, experience, skills)
- `src/hooks/` — Reusable React hooks
- `src/lib/` — Pure utility helpers (formatting, URL/asset helpers, metadata helpers)
- `src/pages/` — Top-level views or case study pages (if multi-view navigation is introduced)
- `src/styles/` — Global stylesheets and design tokens
- `src/types/` — Shared TypeScript domain interfaces and types

Path alias `@/*` resolves to `./src/*`.

---

## 4. Coding Standards

- **TypeScript & Typing:**
  - Use strict TypeScript everywhere (`strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitOverride: true`).
  - Avoid `any` unless strictly justified and documented; prefer `unknown` and type narrowing.
  - Define explicit domain types for repeated structures (projects, experience items, skills, case studies).
- **Component Architecture:**
  - Build small, focused, reusable components; avoid giant monolithic components.
  - Separate presentation components, structured data (`src/data/`), and reusable logic (`src/hooks/`, `src/lib/`).
  - Use data-driven rendering for repeated project, experience, and skill structures.
  - Avoid premature abstractions and unnecessary dependencies.
  - Use clear, descriptive naming for files, components, types, and props.
- **HTML & Accessibility:**
  - Use semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, proper heading hierarchy).
  - Ensure full keyboard navigation and visible focus states for all interactive controls.
  - Maintain accessible ARIA attributes where native semantics are insufficient, and avoid unnecessary DOM nesting.
- **Integrity & Authenticity:**
  - Do **not** invent fake functionality, fake analytics/statistics, fake testimonials, or arbitrary skill percentages.
  - Do **not** introduce placeholder functionality without clearly identifying it.
  - Keep unverified fields gated behind `VerificationStatus` (`'confirmed' | 'pending-verification' | 'not-provided' | 'not-suitable'`) in `src/data/` and read exclusively through `src/lib/content.ts` selectors so unverified items or internal audit flags never render publicly.
  - Consult `docs/PORTFOLIO_CONTENT_AUDIT.md` before promoting any project, metric, or employment entry to `publishable: true` or `'confirmed'`.
  - Avoid generic template patterns; every section should serve a clear engineering or recruiter communication goal.

---

## 5. Styling & Motion Standards

- Use Tailwind CSS v4 conventions exclusively (`@import "tailwindcss";` and CSS-first `@theme` customization when tokens are needed).
- Build mobile-first, responsive layouts tested across mobile, tablet, and desktop viewports.
- Maintain consistent spacing, typography scale, and visual hierarchy; avoid one-off arbitrary values (`[...]`) unless explicitly justified.
- Ensure sufficient color contrast (WCAG AA minimum) across all text, borders, and interactive states.
- Keep motion restrained and purposeful. Never add excessive or distracting animations.
- Always respect `prefers-reduced-motion` (keep `<MotionConfig reducedMotion="user">` active at the app root and respect reduced motion in CSS).

---

## 6. GitHub Pages & Static Hosting Rules

- **Static-only architecture:** GitHub Pages serves static files only. No SSR, no server-side form handlers, and no API routes.
- **Base path configuration:** `vite.config.ts` defaults production `base` to `/portfolio-v2/` (matching `origin`: `Sumit-Sha-DEV/portfolio-v2`) and allows overriding via `VITE_BASE_PATH` (e.g., `"/"` for a custom domain).
- **Asset paths:**
  - Never hardcode root-relative asset paths like `/images/photo.png` or `/favicon.svg`.
  - In `index.html`, prefix `public/` assets with `%BASE_URL%` (e.g., `%BASE_URL%favicon.svg`).
  - In TypeScript/React, prefer static ES imports from `src/assets/` or resolve `public/` paths using `import.meta.env.BASE_URL`.
- **Routing:** Use a single-page architecture with anchor navigation for main sections and hash-based deep linking (`#/projects/<slug>`) or modal/view state for case studies so refreshes under `/portfolio-v2/` never 404 on GitHub Pages. Do not introduce `BrowserRouter` subpath workarounds unless strictly justified.
- **Secrets:** Never commit `.env` files, API keys, tokens, or credentials. Anything bundled into `dist/` is public.

---

## 7. Development Workflow

Future agents working in this repository must follow this sequence:

1. **Inspect first:** Read relevant files and understand the current architecture before editing.
2. **Stay focused:** Make targeted changes scoped to the requested task; avoid rewriting unrelated files.
3. **Validate thoroughly:** Run `npm run typecheck`, `npm run lint`, and `npm run build` after changes.
4. **Verify honestly:** Only report commands as passing after running them and inspecting their output. Report any failures or unresolved issues transparently.
5. **Report clearly:** Summarize modified/created files and any remaining gaps or manual steps.
6. **Git discipline:** Do not commit or push changes automatically unless explicitly instructed by the user.

---

## 8. Design Philosophy

The portfolio should ultimately be:

- **Professional** — Clear narrative, high signal-to-noise ratio.
- **Modern & Distinctive** — Intentional typography, layout, and craft rather than a stock template.
- **Recruiter-Oriented** — Easy to scan for role fit, production impact, architecture, and contact paths.
- **Responsive & Accessible** — Usable by everyone on any device or assistive technology.
- **Performance-Conscious** — Lean bundles, optimized assets, fast initial load.
- **Technically Credible** — Code quality, documentation, and case studies reflect senior engineering standards.
