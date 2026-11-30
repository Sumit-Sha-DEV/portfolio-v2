# portfolio-v2

Personal software developer portfolio built with React, TypeScript, Vite, and Tailwind CSS for GitHub Pages hosting.

## Tech Stack

- **React** (`19.x`) — UI rendering
- **TypeScript** (`7.x`, strict mode) — Static typing
- **Vite** (`8.x`) — Dev server and production bundler
- **Tailwind CSS** (`4.x` via `@tailwindcss/vite`) — Utility-first styling
- **Lucide React** — Iconography
- **Motion** (`motion/react` with `LazyMotion`) — Reduced-motion-safe UI transitions
- **Oxlint** — Linting
- **Vitest + Testing Library + axe-core** — Automated unit, routing, and accessibility tests

## Local Development

### Prerequisites

- Node.js `v22+` (verified on `v22.22.0`)
- npm `10+` (verified on `10.9.4`)

### Setup & Commands

```bash
npm install
```

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start local Vite development server |
| `npm run typecheck` | Run strict TypeScript project-reference checks (`tsc -b`) |
| `npm run lint` | Run `oxlint` across the codebase |
| `npm run test` | Run automated Vitest unit, routing, gating, and accessibility suites |
| `npm run build` | Run TypeScript checks and build static production assets to `dist/` |
| `npm run check` | Run `typecheck`, `lint`, `test`, and `build` sequentially |
| `npm run preview` | Preview the production build locally under `/portfolio-v2/` |

## Project Structure

```text
portfolio-v2/
├── .github/workflows/
│   └── deploy.yml          # GitHub Actions Pages build & artifact deployment
├── docs/                   # Internal architecture, audit & verification docs
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── layout/         # Header, Footer, PageShell
│   │   ├── projects/       # Hash-routed case-study views & NotFound
│   │   ├── sections/       # Hero, Projects, Experience, Skills, About, Contact
│   │   └── ui/             # Reusable primitives
│   ├── data/               # Typed portfolio sources with verification flags
│   ├── hooks/              # useHashRoute, useActiveSection
│   ├── lib/                # Public-safe content selectors & SEO/asset helpers
│   ├── styles/             # Tailwind CSS v4 @theme tokens & base styles
│   ├── test/               # Vitest setup and test suites
│   ├── types/              # Strict TypeScript domain & verification types
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
└── vitest.config.ts
```

## GitHub Pages Deployment

- **Expected URL:** `https://sumit-sha-dev.github.io/portfolio-v2/`
- **Deployment mechanism:** Artifact-based GitHub Actions deployment configured in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) using `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, and `actions/deploy-pages@v4`.
- **Automated triggers:** Runs `typecheck`, `lint`, `test`, and `build` on every push to `main` before uploading and deploying `dist/`.
- **Manual deployment:** Trigger from the repository **Actions** tab (`Deploy Portfolio to GitHub Pages` -> **Run workflow**) via `workflow_dispatch`.
- **Required GitHub setting:** In repository **Settings -> Pages -> Build and deployment**, set **Source** to **GitHub Actions**.
- **Base path configuration:** `vite.config.ts` defaults production `base` to `/portfolio-v2/` and honors `VITE_BASE_PATH` (provided automatically by `configure-pages` in CI, supporting custom domains without code changes). Hash-based routing (`#/projects/<slug>`) ensures zero 404s on refresh.
- **Contact form (Formspree) & Social / Resume configuration:**
  - Social links (`GitHub`, `LinkedIn`, `Instagram`, `Facebook`), email, and resume PDF links are configured centrally in `src/data/social.ts` (unconfirmed or empty entries stay hidden automatically).
  - For a downloadable PDF resume, place the verified PDF at `public/resume.pdf`, set `contactSource.resumeUrl.value` to `'resume.pdf'` (or a verified `https://` URL), and set `status: 'confirmed'`.
  - **Formspree static form setup:**
    1. Create a free Formspree account and create a new form targeting your inbox.
    2. Copy your public endpoint URL (`https://formspree.io/f/<yourFormId>`).
    3. Locally: copy `.env.example` to `.env.local` (git-ignored) and set `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/<yourFormId>`.
    4. GitHub Actions production build: add `VITE_FORMSPREE_ENDPOINT` under repository **Settings -> Secrets and variables -> Actions -> Variables**.
    5. Redeploy by pushing to `main` or running **Deploy Portfolio to GitHub Pages -> Run workflow**.
    6. Test a real submission from the deployed site and confirm the email arrives in your Formspree-linked inbox.
    7. Verify both **success** (green confirmation banner + reset form) and **failure/validation** states (invalid fields focus with alerts; network/4xx responses display actionable error notices, while `_gotcha` filters automated bot input).

**Deployment Status:** Workflow and static build artifacts are configured and validated locally; live publishing runs via GitHub Actions on push to `main` once GitHub Pages Source is set to **GitHub Actions**.
