# Phase 2 — Project Evidence Matrix & Codebase Metrics Audit

This document evaluates every project candidate against the 15 required evidence criteria and documents how reported codebase metrics must be verified before publication.

**Classification Legend:**
- `CONFIRMED` — Directly verified from repository files or explicit user confirmation.
- `NEEDS USER VERIFICATION` — Mentioned in project context, but unverified and **blocked from public display**.
- `NOT PROVIDED` — Required asset or detail has not been supplied yet.
- `NOT SUITABLE FOR PUBLICATION` — Non-software-engineering work or low-signal material unsuitable as a primary portfolio showcase.

---

## Publication Readiness Summary

| Candidate | Priority | Public Readiness | Blocking Gaps |
| :--- | :--- | :--- | :--- |
| **1. Real-Estate Full-Stack Web Application** | Primary (Flagship) | **Blocked (`publishable: false`)** | Unverified codebase metrics, unverified stack/architecture details, missing problem/role/ownership confirmation, missing repo/live/disclosure status, missing screenshots |
| **2. CRM Development & Workflow System** | Secondary / Evaluate | **Blocked (`publishable: false`)** | Unclear whether custom full-stack software or operational CRM configuration; missing stack, architecture, deliverables, links, screenshots |
| **3. Google Apps Script Automation** | Low / Supporting Only | **Blocked (`publishable: false`)** | Missing script scope, architecture, and outcomes; better framed as supporting automation bullet under work experience unless substantially complex |
| **4. React / Next.js & Frontend Projects** | High (Need 1–2 Public Demos) | **Blocked (`publishable: false`)** | Specific project names, repositories, live URLs, and screenshots have not yet been provided |

---

## Candidate 1: Real-Estate Full-Stack Web Application

| Field | Status | Evidence / Source | Action Required |
| :--- | :--- | :--- | :--- |
| **1. Project name** | `NEEDS USER VERIFICATION` | Referred to generically as a "real-estate web application" in Phase 1 brief | Confirm official project name or safe public title (if proprietary) |
| **2. Problem being solved** | `NOT PROVIDED` | Not specified in brief | Document concrete business/user problem in `docs/PHASE_2_USER_VERIFICATION.md` |
| **3. Intended users** | `NOT PROVIDED` | Not specified in brief | Specify user roles (e.g., agents, admins, buyers, internal ops) |
| **4. Actual contribution and role** | `NOT PROVIDED` | Not specified in brief | Clarify solo vs. team ownership and exact modules built by you |
| **5. Technologies genuinely used** | `NEEDS USER VERIFICATION` | "14,500+ lines of TypeScript" reported; broader background mentions React/Next.js/Node/Express/MongoDB/Prisma, but project-specific stack is unverified | Confirm exact frontend, backend, database, ORM, auth, and deployment stack used in this specific app |
| **6. Architecture** | `NEEDS USER VERIFICATION` | Reported areas: frontend app architecture, backend API architecture, auth, authorization, DB design, property management, workflows, deployment | Verify actual architecture from source repo or detailed technical walkthrough |
| **7. Major implemented features** | `NOT PROVIDED` | Only broad area ("property management", "application workflows") mentioned | List 3–5 concrete verified user/system features |
| **8. Important engineering decisions** | `NOT PROVIDED` | Brief states not to invent architectural decisions without evidence | Document 1–2 real decisions + tradeoffs after inspecting codebase/owner notes |
| **9. Technical challenges and solutions** | `NOT PROVIDED` | None provided yet | Document 1–2 genuine challenges solved during development |
| **10. Repository URL** | `NOT PROVIDED` | Not provided (repo not present in local workspace) | Provide GitHub repo URL or confirm it is private/proprietary |
| **11. Live deployment URL** | `NOT PROVIDED` | Not provided | Provide live URL or mark as internal/private deployment |
| **12. Screenshots or visual assets** | `NOT PROVIDED` | None exist in `public/` or `src/assets/` | Provide 2–4 redacted/clean screenshots or architecture diagram |
| **13. Verified metrics** | `NEEDS USER VERIFICATION` | Reported: `31 routes`, `42 API endpoints`, `11 backend modules`, `14,500+ lines of TypeScript` (unverified) | Verify against source repo using the methods in Section "Reported Codebase Metrics Verification" below, or omit |
| **14. Current project status** | `NEEDS USER VERIFICATION` | Deployment area mentioned, live status unknown | Confirm whether `production`, `internal`, `in-development`, or `archived` |
| **15. Public disclosure limitations** | `NOT PROVIDED` | Unknown whether proprietary to Build Wealth Realtors or open-source | Confirm NDA/confidentiality constraints and allowed visual/code disclosures |

---

## Candidate 2: CRM Development & Business Workflow System

| Field | Status | Evidence / Source | Action Required |
| :--- | :--- | :--- | :--- |
| **1. Project name** | `NOT PROVIDED` | Mentioned generically as "CRM development" / "CRM workflows" | Confirm project name and whether it is separate from Candidate 1 |
| **2. Problem being solved** | `NOT PROVIDED` | Implied lead/real-estate workflow management | Document exact operational bottleneck addressed |
| **3. Intended users** | `NOT PROVIDED` | Not specified | Confirm who uses the CRM workflows |
| **4. Actual contribution and role** | `NOT PROVIDED` | Not specified | Clarify custom code built vs. off-the-shelf CRM setup (if no-code only, classify `NOT SUITABLE FOR PUBLICATION` as a coding project) |
| **5. Technologies genuinely used** | `NOT PROVIDED` | Not specified for CRM specifically | Confirm languages, frameworks, APIs, or databases used |
| **6. Architecture** | `NOT PROVIDED` | None provided | Document system/data flow if custom-built software |
| **7. Major implemented features** | `NOT PROVIDED` | None provided | List concrete software features if selected |
| **8. Important engineering decisions** | `NOT PROVIDED` | None provided | Document real technical decisions if selected |
| **9. Technical challenges and solutions** | `NOT PROVIDED` | None provided | Document technical challenges if selected |
| **10. Repository URL** | `NOT PROVIDED` | Not provided | Provide repo URL or mark private |
| **11. Live deployment URL** | `NOT PROVIDED` | Not provided | Provide URL or mark internal |
| **12. Screenshots or visual assets** | `NOT PROVIDED` | None provided | Provide redacted screenshots if selected |
| **13. Verified metrics** | `NOT PROVIDED` | None provided | Keep empty unless verified |
| **14. Current project status** | `NEEDS USER VERIFICATION` | Unknown | Confirm status and whether it belongs in Experience vs. Projects |
| **15. Public disclosure limitations** | `NOT PROVIDED` | Unknown | Confirm business confidentiality rules |

---

## Candidate 3: Google Apps Script Automation

| Field | Status | Evidence / Source | Action Required |
| :--- | :--- | :--- | :--- |
| **1. Project name** | `NOT PROVIDED` | Mentioned as "Google Apps Script automation" | Confirm whether this is a standalone case study or supporting Experience bullet |
| **2. Problem being solved** | `NOT PROVIDED` | Not specified | Document automated workflow problem |
| **3. Intended users** | `NOT PROVIDED` | Not specified | Confirm internal team / operations users |
| **4. Actual contribution and role** | `NEEDS USER VERIFICATION` | Confirmed exposure to Google Apps Script | Confirm script ownership and engineering complexity |
| **5. Technologies genuinely used** | `CONFIRMED` | Confirmed in Phase 1 brief (`Google Apps Script`) | Confirm any connected APIs (Sheets, Gmail, CRM webhooks, etc.) |
| **6. Architecture** | `NOT PROVIDED` | Not specified | Document triggers, external API calls, and error handling if featured |
| **7. Major implemented features** | `NOT PROVIDED` | Not specified | List concrete automated workflows |
| **8. Important engineering decisions** | `NOT PROVIDED` | Not specified | Document idempotency/rate-limit/retry decisions if applicable |
| **9. Technical challenges and solutions** | `NOT PROVIDED` | Not specified | Document technical challenges if featured |
| **10. Repository URL** | `NOT PROVIDED` | Not provided | Provide repo/clasp URL if available |
| **11. Live deployment URL** | `NOT SUITABLE FOR PUBLICATION` | Internal workspace automation typically has no public live URL | Mark N/A (internal automation) |
| **12. Screenshots or visual assets** | `NOT PROVIDED` | None provided | Provide workflow diagram if featured |
| **13. Verified metrics** | `NOT PROVIDED` | No verified time-saved or volume numbers | Do not invent time-saved metrics |
| **14. Current project status** | `NEEDS USER VERIFICATION` | Unknown | Confirm active/archived status and role placement |
| **15. Public disclosure limitations** | `NOT PROVIDED` | Likely tied to business operations | Confirm if details can be shared |

---

## Candidate 4: React / Next.js & Frontend Projects (Candidate Pool)

| Field | Status | Evidence / Source | Action Required |
| :--- | :--- | :--- | :--- |
| **1. Project name** | `NOT PROVIDED` | Brief references "React and frontend projects" generically | Identify 1–2 specific React/Next.js projects to feature |
| **2. Problem being solved** | `NOT PROVIDED` | Not specified | Provide problem statement per selected project |
| **3. Intended users** | `NOT PROVIDED` | Not specified | Specify target users per project |
| **4. Actual contribution and role** | `NOT PROVIDED` | Not specified | Confirm solo vs. collaborative role |
| **5. Technologies genuinely used** | `NEEDS USER VERIFICATION` | Background lists React, Next.js, TypeScript, Tailwind, TanStack Query, Redux Toolkit, RHF, Zod | Map exact verified libraries to each specific project |
| **6. Architecture** | `NOT PROVIDED` | Not specified | Document state, routing, data fetching, and component structure |
| **7. Major implemented features** | `NOT PROVIDED` | Not specified | List implemented features per project |
| **8. Important engineering decisions** | `NOT PROVIDED` | Not specified | Document key frontend decisions (e.g., state/caching/form validation) |
| **9. Technical challenges and solutions** | `NOT PROVIDED` | Not specified | Document challenges solved |
| **10. Repository URL** | `NOT PROVIDED` | Only `portfolio-v2` repo is currently known | Provide public GitHub URLs (high value for frontend/React reviewers) |
| **11. Live deployment URL** | `NOT PROVIDED` | None provided | Provide live demo URLs |
| **12. Screenshots or visual assets** | `NOT PROVIDED` | None provided | Provide desktop + mobile screenshots |
| **13. Verified metrics** | `NOT PROVIDED` | None provided | Keep empty unless verified (e.g., Lighthouse/bundle if measured) |
| **14. Current project status** | `NOT PROVIDED` | Not specified | Confirm status per project |
| **15. Public disclosure limitations** | `NOT PROVIDED` | Not specified | Confirm open-source / public visibility |

---

## Non-SWE Background Items Classification

| Item | Classification | Rationale |
| :--- | :--- | :--- |
| **Meta Ads** | `NOT SUITABLE FOR PUBLICATION` | Digital marketing function; dilutes Full Stack / React / Software Engineer positioning |
| **Social media management** | `NOT SUITABLE FOR PUBLICATION` | Marketing/operations responsibility; not relevant evidence for software engineering roles |
| **Lead generation (marketing campaigns)** | `NOT SUITABLE FOR PUBLICATION` | Keep non-technical campaign tasks out; include only if backed by custom software/API/CRM engineering |

---

## Reported Codebase Metrics Verification (Step 4)

### Local Verification Availability
The source repository for the reported real-estate web application is **not present in this workspace** (`C:\Users\USER\OneDrive\Desktop\Portfolio` contains only `portfolio-v2`). **Local verification cannot be performed right now.** All four figures remain classified as `NEEDS USER VERIFICATION` and are gated (`publishable: false`) in `src/data/projects.ts`.

### Exact Verification Method Required for Each Reported Metric

1. **31 Application Routes** (`NEEDS USER VERIFICATION`)
   - **Method:** Inspect the frontend router configuration (e.g., Next.js `app/**/page.tsx` or `pages/**/*` excluding `_app`/`_document`/`api`, or React Router route definitions).
   - **Command Example (Next.js App Router):** Count concrete `page.{ts,tsx,js,jsx}` files excluding layout/loading/error files, and verify each corresponds to a distinct navigable route.

2. **42 API Endpoints** (`NEEDS USER VERIFICATION`)
   - **Method:** Count distinct HTTP method + path handlers (e.g., Next.js `route.ts` exported HTTP methods `GET`/`POST`/`PUT`/`PATCH`/`DELETE`, or Express `router.(get|post|put|patch|delete)` registrations across route files), excluding middleware and health checks if counting business endpoints separately.
   - **Verification Rule:** Produce an explicit endpoint inventory grouped by module so the count is reproducible.

3. **11 Backend Modules** (`NEEDS USER VERIFICATION`)
   - **Method:** Inspect the backend source directory structure (e.g., `src/modules/*`, `server/modules/*`, or `services/*`) and list the 11 domain/module folders with a 1-line responsibility note each.

4. **14,500+ Lines of TypeScript** (`NEEDS USER VERIFICATION`)
   - **Method:** Run `cloc` or `tokei` against the repository root while excluding `node_modules`, `.next`, `dist`, `build`, lockfiles, and auto-generated schema/type outputs (`--exclude-dir=node_modules,.next,dist,build`).
   - **Verification Rule:** Record the exact command output (code lines vs. blank/comment lines) before publishing any LOC figure—or omit LOC entirely if qualitative architectural evidence is stronger.
