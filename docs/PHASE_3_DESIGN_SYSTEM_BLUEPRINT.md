# Phase 3 — Visual Design System & Experience Blueprint

> **Scope Note:** This document defines the complete visual design system, component behavior, case-study experience, motion rules, and responsive/accessibility specifications for `portfolio-v2`. It is an implementation-ready blueprint—no UI components, CSS tokens, or animations have been implemented in Phase 3.

---

## 1. Design Philosophy

The portfolio is designed to read like a **senior software engineer's technical product**, not a generic template or marketing brochure.

- **Signal over decoration:** Every element must help a recruiter, engineering manager, or startup founder evaluate technical competence, architecture judgment, and role fit within seconds.
- **Truthful presentation:** All UI rendering remains strictly gated by `src/lib/content.ts` public selectors (`VerificationStatus === 'confirmed'` and `publishable === true`). Optional/missing fields collapse gracefully without awkward empty boxes.
- **Craft through restraint:** Hierarchy comes from crisp typography, hairline borders, measured whitespace, and clear information grouping—never from glowing gradients, glassmorphism, or gratuitous motion.

---

## 2. Design Direction

- **Selected Direction:** **Restrained, Typography-Led Technical Portfolio (Light-First Editorial Canvas with Crisp Slate Hierarchy).**
- **Why Selected:** Recruiters and engineering managers review portfolios alongside LinkedIn, GitHub, and PDF resumes during daytime workflows. A high-contrast light slate canvas with crisp `1px` borders, subtle surface stepping, and selective monospace metadata feels deliberate, authoritative, and distinct from generic dark-purple AI portfolio templates.
- **Rejected Alternatives:**
  1. *Dark-mode + neon accents + glassmorphism:* Rejected—visually indistinguishable from generic AI-generated portfolios and harder to scan in long-form case studies.
  2. *Stark monochrome brutalism:* Rejected—without subtle surface separation and a clear functional link accent, dense project metadata loses scan hierarchy.
  3. *Illustration/gradient-heavy agency style:* Rejected—wastes above-the-fold recruiter attention and weakens engineering credibility.

---

## 3. Typography Recommendations

- **Selected Font Pairing (Free, Self-Hosted or Variable CSS / System Fallback, Zero Paid Services):**
  - **Primary UI, Headings & Prose:** `'Inter'`, fallback `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
  - **Technical Metadata & Stack Labels:** `'JetBrains Mono'`, fallback `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
- **Why Selected:** `Inter` provides neutral geometric clarity, strong x-height legibility at `14px–16px`, and clean tabular numerals (`tabular-nums`). `JetBrains Mono` distinguishes technical tags, dates, and route/stack metadata cleanly without overpowering prose.
- **Rejected Alternatives:** Display/serif headlines (can feel editorial-magazine rather than product engineering) or oversized `72px+` hero typography (pushes real evidence below the fold).
- **Usage Rules:**
  - Monospace is restricted strictly to stack tags, date ranges, section indices/labels, and technical metadata—never body copy.
  - Line length (`max-w-prose` / `~65ch`) is enforced on project descriptions and case-study narratives.

### Type Scale

| Role | Size (Mobile -> Desktop) | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- |
| **Hero `h1`** | `2rem` (`32px`) -> `2.75rem` (`44px`) | `600`–`700` | `1.15` | `-0.025em` |
| **Section `h2`** | `1.375rem` (`22px`) -> `1.75rem` (`28px`) | `600` | `1.25` | `-0.02em` |
| **Card / Block `h3`** | `1.125rem` (`18px`) -> `1.25rem` (`20px`) | `600` | `1.3` | `-0.015em` |
| **Lead Copy** | `1.0625rem` (`17px`) -> `1.125rem` (`18px`) | `400` | `1.6` | `0` |
| **Body Copy** | `1rem` (`16px`) | `400` | `1.65` | `0` |
| **Secondary / Meta** | `0.875rem` (`14px`) | `400`–`500` | `1.5` | `0` |
| **Mono Badge / Label** | `0.75rem` (`12px`) -> `0.8125rem` (`13px`) | `500` | `1.4` | `0.02em` |

---

## 4. Color Palette (with Hex Values)

| Token Purpose | Hex Value | Contrast / Usage Notes |
| :--- | :--- | :--- |
| **Primary Background (Canvas)** | `#F8FAFC` | Main page surface; softer than `#FFFFFF` to prevent glare |
| **Secondary Surface** | `#F1F5F9` | Subtle band alternation, code/architecture callout wells |
| **Elevated Surface** | `#FFFFFF` | Featured project cards, case-study panels, mobile nav drawer |
| **Primary Text** | `#0F172A` | Headings and primary prose (~17.5:1 contrast on `#F8FAFC`) |
| **Secondary Text** | `#334155` | Supporting descriptions and list bullets (~9.6:1 on `#F8FAFC`) |
| **Muted Text** | `#475569` | Dates, captions, metadata labels (~6.9:1 on `#F8FAFC`, WCAG AA compliant) |
| **Border (Default)** | `#E2E8F0` | `1px` crisp structural dividers and card outlines |
| **Border (Hover / Emphasis)** | `#CBD5E1` | Interactive card hover and active input/button borders |
| **Primary Accent** | `#1D4ED8` | Primary CTA fill, active links (~6.4:1 contrast with `#FFFFFF`) |
| **Accent Hover** | `#1E40AF` | Hover/active state for primary actions |
| **Accent Subtle Surface** | `#EFF6FF` | Selected filter/tag fill (paired with `#BFDBFE` border and `#1E40AF` text) |
| **Focus Ring** | `#2563EB` | `2px` solid keyboard focus outline with `2px` offset |
| **Success (Copy / Live Status)** | `#15803D` | Paired with `#F0FDF4` bg and `#BBF7D0` border |
| **Warning (Disclosure / Internal Notice)** | `#B45309` | Paired with `#FFFBEB` bg and `#FDE68A` border |
| **Error (Fallback / Validation)** | `#B91C1C` | Paired with `#FEF2F2` bg and `#FECACA` border |

---

## 5. Design Tokens Concept (Tailwind CSS v4)

- Implemented later inside `src/styles/index.css` using Tailwind CSS v4 CSS-first `@theme` variables and semantic CSS custom properties (`--bg-canvas`, `--bg-surface`, `--text-primary`, `--border-default`, `--accent-primary`).
- No `tailwind.config.js` will be introduced, preserving pure Tailwind v4 architecture.
- Avoids one-off arbitrary classes (`[...]`) in components by mapping semantic surface, border, and font tokens cleanly.

---

## 6. Spacing Scale

Standardized on a `4px` / `8px` geometric progression:

- **Micro (`4px`, `8px`, `12px`):** Inline icon gaps, tag padding, label-to-value pairs.
- **Component (`16px`, `20px`, `24px`):** Card internal padding (`p-5` mobile, `p-6` desktop), grid gaps, button groups.
- **Group (`32px`, `48px`):** Header-to-content spacing inside sections, stacked project items.
- **Section Rhythm (`64px`, `80px`, `96px`):** Vertical section padding (`py-16` mobile, `py-20` tablet, `py-24` desktop). Dense enough to keep key proof within 1–2 scrolls while preserving clean breathing room.

---

## 7. Layout and Grid System

- **Desktop (`>= 1024px`):** 12-column grid (`gap-6` / `24px`).
  - Hero: Single focused `8–9` column content block (left-aligned, no wasted split graphic).
  - Flagship Project: `7:5` or `6:6` horizontal split (architecture/screenshot frame + technical summary) when visuals exist, collapsing cleanly to a structured full-width engineering card when visuals are absent.
  - Secondary Projects: 2-column equal grid.
  - Skills: 3-column category grid.
- **Tablet (`768px–1023px`):** 2-column grids for skills and secondary projects; stacked flagship project card.
- **Mobile (`< 768px`):** Single-column layout throughout with `16px–20px` horizontal page gutters.

---

## 8. Container Widths

- **Global Page Container:** `max-w-6xl` (`1152px`, centered with `mx-auto px-4 sm:px-6 lg:px-8`).
- **Case Study Reading Container:** `max-w-3xl` (`768px`) for narrative blocks (`Problem`, `Architecture`, `Engineering Decisions`) to maintain optimal `65ch–70ch` line measure, expanding to `max-w-5xl` (`1024px`) for wide architecture/screenshot frames.

---

## 9. Responsive Breakpoints

Using Tailwind CSS v4 standard mobile-first breakpoints:
- **Base (`< 640px`):** Mobile layout, stacked CTAs, drawer/sheet mobile menu.
- **`sm` (`640px+`):** Inline hero CTA row, comfortable metadata wrapping.
- **`md` (`768px+`):** Tablet 2-column grids, expanded horizontal navigation bar.
- **`lg` (`1024px+`):** Full desktop layout, flagship 2-column split, 3-column skills grid.
- **`xl` (`1280px+`):** Max container cap (`1152px`) stabilizes line lengths and card proportions.

---

## 10. Border Radius Strategy

Consistent, restrained architectural corners using standard Tailwind scale:
- **Cards, Panels, Screenshot Frames:** `rounded-lg` (`8px`).
- **Buttons, Inputs, Icon Buttons:** `rounded-md` (`6px`).
- **Stack Badges & Status Pills:** `rounded` (`4px`).
- **Avoided:** Overly pill-shaped cards (`rounded-3xl`) or inconsistent mixed corner styles.

---

## 11. Component Visual Principles

- **Surfaces over shadows:** Use `1px solid #E2E8F0` borders and background stepping (`#F8FAFC` -> `#FFFFFF`) instead of heavy drop shadows; reserve subtle `shadow-xs` only for elevated hover/overlay panels.
- **Explicit interactive affordance:** Primary CTAs use solid `#1D4ED8` fill; secondary CTAs use `#FFFFFF` fill with `#CBD5E1` border; text links use clear underline-on-hover or arrow/external-icon affordances.
- **Zero empty shells:** Optional fields (`screenshots`, `liveUrl`, `repositoryUrl`, `metrics`, `availability`) must omit gracefully via conditional rendering—never render broken placeholder boxes.

---

## 12. Navigation Design

- **Structure:** Sticky single-row top header (`h-16`, `bg-[#F8FAFC]/95` with subtle `border-b border-[#E2E8F0]`—solid/opaque enough without blurry glassmorphism).
- **Left:** Confirmed display name (or verified handle fallback) as a home anchor (`#top`), styled cleanly in `font-semibold` without an oversized logo gimmick.
- **Center/Right (Desktop `md+`):** Text links (`Projects`, `Experience`, `Skills`, `About`, `Contact`) plus concise utility links (`GitHub` icon+label, `Resume` link when confirmed).
- **Mobile (`< md`):** Menu toggle button (`44x44px` minimum target) opening a clean accessible vertical menu panel with `Escape` and link-click auto-close.
- **Scroll & Active State:** Smooth native anchor scrolling (disabled automatically under `prefers-reduced-motion: reduce`), with optional subtle IntersectionObserver active-section highlight in the nav.

---

## 13. Hero Design

- **Purpose:** Communicate role fit, primary stack, and next action in under 5 seconds—no generic *"Hi, I'm X, I love coding"* banner.
- **Composition (Left-Aligned Editorial Stack):**
  1. **Context Line (Mono):** `Full Stack Developer · React, Next.js, TypeScript & Node.js` (plus optional confirmed availability pill *only* if `profile.availability` is verified).
  2. **Primary Headline (`h1`):** Concise, factual positioning statement focused on building reliable full-stack web applications.
  3. **Supporting Copy (1–2 sentences):** Grounded summary from `profile.summary` (verified before publication).
  4. **Primary Action Row:** Primary CTA (`View Projects` -> `#projects`), Secondary CTAs (`Resume` when confirmed, `GitHub`, `Contact` -> `#contact`).
  5. **Core Stack Strip:** Compact inline list of primary technologies (`React`, `Next.js`, `TypeScript`, `Node.js`, `PostgreSQL / MongoDB` — strictly matched to confirmed skills).
- **Rejected:** Giant centered 3-line display slogans, floating tech icons, or artificial typewriter animations.

---

## 14. Featured Project Design

- **Hierarchy:** Most visually prominent section on the homepage (`#projects`).
- **Flagship Project Card (Lead Item):**
  - Clean structured layout: Project Title + Project Status badge (`Production` / `Internal` etc.), concise Problem -> Solution summary, verified Role & Architecture highlights, top 5–6 stack tags, and Action Bar (`Read Case Study`, plus `Live Site` and `GitHub` only when confirmed).
  - **Screenshot / Visual Treatment:** When `screenshots.length > 0`, display a crisp `16:10` framed preview (`border border-[#E2E8F0] rounded-lg overflow-hidden`) alongside the summary; when no screenshots are confirmed, render a clean, full-width structured engineering card with an architecture summary block so there is zero awkward empty space.
- **Secondary Projects:** 2-column grid of compact cards below the flagship project, keeping stack tags capped (5–6 max) and linking to full case studies.
- **Content Gating:** Driven exclusively by `toPublicProjects()` (`publishable === true`).

---

## 15. Experience Design

- **Selected Layout:** **Editorial Structured List** (chronological rows with left-column metadata: organization, dates, employment type/location; right-column engineering summary, deliverables, and stack).
- **Why Selected over Vertical Timeline:** Excessive timeline dots, glowing vertical lines, and zigzag cards add visual noise and break down on mobile. A clean two-column editorial row aligns dates cleanly and keeps focus on concrete engineering deliverables.
- **Content Rule:** Separates software engineering contributions cleanly; non-SWE marketing items remain excluded.

---

## 16. Skills Design

- **Selected Layout:** **3-Column Scannable Domain Matrix** (`Frontend Engineering`, `Backend, APIs & Data`, `Platforms & Tooling`), driven by `toPublicSkillGroups(skillGroups, { homepageOnly: true })`.
- **Presentation:** Each category card displays its title, 1-line scope note, and clean structured inline tags/list items distinguishing `core` skills visually (slightly stronger weight/border) from `supporting` libraries.
- **Rejected:** Percentage bars (`React 90%`), radar charts, or giant decorative icon walls—recruiters distrust arbitrary self-ratings.

---

## 17. About and Education Design

- **Layout:** Compact 2-column split (`~7:5` on desktop):
  - **Left (Engineering Background):** Short, factual 2-paragraph narrative covering how you approach full-stack engineering, maintainability, and business problem-solving—zero generic *"passionate about technology"* clichés.
  - **Right (Education & Credentials Card):** Clean structured block displaying `B.Sc. in Computer Science` (plus confirmed institution/year if provided).

---

## 18. Contact Design

- **Layout:** Focused closing band (`#contact`) with clear headline, short inquiry note (`contact.inquiryNote`), and direct low-friction actions:
  - **Primary Email Action:** `mailto:` link paired with a one-click **Copy Email** button showing accessible `aria-live` confirmation (`Copied`).
  - **Direct Links:** `LinkedIn`, `GitHub`, and `Resume` (each rendered only when verified).
- **Rejected:** Fake contact form that posts nowhere or forces third-party form-spam dependencies on a static site.

---

## 19. Footer Design

- **Layout:** Minimal single-row bar (`border-t border-[#E2E8F0] py-8`) containing owner name/copyright, quick return-to-top anchor (`#top`), and compact text links (`GitHub`, `LinkedIn`, `Email`). No bloated multi-column sitemap.

---

## 20. Case Study Design

### GitHub Pages Routing Strategy
- **Selected Strategy:** **Hash-synchronized view routing (`#/projects/<slug>`) via a lightweight custom React hook (no external router dependency).**
- **Why Selected over Pure In-Memory View State:** Pure React state breaks browser Back/Forward navigation and prevents sharing direct links to a specific project case study. Hash routing (`https://sumit-sha-dev.github.io/portfolio-v2/#/projects/<slug>`) supports browser history, deep linking, and page refreshes on GitHub Pages with **zero 404 errors** and **zero added bundle dependencies**.

### Case Study Structure (16 Required Elements)
1. **Return Navigation:** Sticky/top `← Back to Projects` link returning smoothly to `#projects`.
2. **Project Overview Header:** Name, short summary, status badge, timeline (if verified), and quick links (`Live Project`, `Repository`).
3. **Metadata Strip:** Role, Core Stack, Status, Verified Metrics (only if `status === 'confirmed'`).
4. **Screenshots / Visuals:** Framed responsive gallery or architecture visual (hidden cleanly if none exist).
5. **Problem & Target Users:** Concise 2-part block explaining who had the problem and why it mattered.
6. **Solution & Architecture:** High-level system walkthrough covering frontend, API/backend, and data design.
7. **My Role:** Explicit ownership boundaries.
8. **Major Features:** Scannable bullet list of verified capabilities.
9. **Engineering Decisions:** Structured Decision -> Rationale -> Tradeoff cards/rows.
10. **Challenges & Solutions:** Paired Challenge -> Resolution blocks demonstrating debugging and architectural judgment.
11. **Verified Outcomes & Disclosure Note:** Factual outcomes plus transparent public disclosure note if proprietary/private.
12. **Related Projects & Bottom Return CTA:** Compact next/other project links + `Back to all projects` / `Contact` CTA.

---

## 21. Motion System

- **Philosophy:** Motion clarifies state changes and spatial orientation; it never competes with reading.
- **Timing & Easing:**
  - Micro-interactions (button hover, link underline, copy feedback): `150ms`, `ease-out`.
  - Subtle entrance / case-study view transitions: `220ms` max, `cubic-bezier(0.22, 1, 0.36, 1)` (subtle opacity + `8px` Y-shift).
- **Rules:**
  - Keep root `<MotionConfig reducedMotion="user">` active.
  - Strictly forbid continuous background loops, parallax scrolling, kinetic typography, or scroll-locking effects.
  - Use `motion/react` only where interactive state transitions benefit (e.g., case-study view switch or mobile menu transition); standard CSS transitions handle hover/focus states cleanly.

---

## 22. Accessibility Requirements

- **Semantic Landmarks:** Single `<header>`, `<nav aria-label="Primary">`, `<main>`, `<section aria-labelledby="...">`, `<article>` for project/experience entries, `<footer>`.
- **Heading Hierarchy:** Strict sequential `h1 -> h2 -> h3` without skipped levels; single `h1` per view.
- **Keyboard & Focus:** Skip-to-content link (`Skip to main content`) as first focusable element; full `Tab` / `Shift+Tab` traversal; `Escape` closes mobile menu/case-study overlay if modal-based; visible `2px` `#2563EB` focus ring via `:focus-visible`.
- **Contrast & Touch Targets:** Minimum `4.5:1` text contrast (`#475569` on `#F8FAFC` exceeds `6.8:1`); minimum `44x44px` tap targets on mobile buttons/links.
- **Screen Readers:** Meaningful `alt` text on screenshots, `aria-hidden="true"` on decorative Lucide icons, `aria-live="polite"` for copy-email feedback, descriptive link labels (avoid vague `"Click here"` or bare `"View"`).

---

## 23. Responsive Design Behavior

- **Mobile (`< 640px`):** Single-column layout, full-width or cleanly wrapped CTAs, no horizontal overflow (`overflow-x-clip` safeguard only—never hide broken widths), readable `16px` body copy.
- **Tablet (`768px+`):** Inline nav replaces mobile drawer; 2-column project and skill grids activate.
- **Desktop (`1024px+`):** Flagship project split view and 3-column skills matrix activate; `1152px` container centers comfortably on large (`1440px+`) monitors without over-stretching line lengths.
- **Images:** Responsive `aspect-[16/10]` containers with `object-cover` / `loading="lazy"` on below-the-fold screenshots and explicit width/height attributes to prevent CLS.

---

## 24. Implementation Recommendations (For Phase 4+)

1. **Gate UI rollout on Phase 2 verification:** Populate confirmed values in `src/data/` first (at minimum display name, email, resume/LinkedIn, Build Wealth Realtors verified record, and at least 1–2 verified projects) so Phase 4 renders real content rather than empty sections.
2. **Design tokens first:** Define typography, surface, border, and accent variables in `src/styles/index.css` using Tailwind CSS v4 `@theme`.
3. **Build primitives before sections:** Create minimal reusable components in `src/components/ui/` (`Container`, `SectionHeader`, `Badge`, `ButtonLink`) and shell in `src/components/layout/` (`Header`, `Footer`, `SkipLink`).
4. **Implement `useHashRoute` in `src/hooks/`:** Handle `#/projects/<slug>` and section anchors (`#projects`, etc.) cleanly without any router package.
5. **Maintain static SEO & subpath discipline:** Update `index.html` metadata and use `resolvePublicAsset()` / `%BASE_URL%` for all public assets so GitHub Pages `/portfolio-v2/` builds remain 100% functional.
