# Portfolio Verification Checklist (Phase 6A)

Fill in the `Answer:` blanks below so verified facts can be promoted in `src/data/` during Phase 6B. Leave optional items blank or write `Omit` if you do not want them published.

---

## Status Summary (Before You Fill This Out)

### 1. Already Confirmed & Published (In `src/data/`)
- **Positioning:** `Full Stack Developer` — `React · Next.js · TypeScript · Node.js`
- **Target Roles:** Full Stack, React, Next.js, Frontend, JavaScript/TypeScript Developer, Software Engineer
- **Degree:** `B.Sc. in Computer Science`
- **GitHub:** `https://github.com/Sumit-Sha-DEV` (`Sumit-Sha-DEV`)
- **Flagship Project:** `Build Wealth Realtors Website` (`publishable: true` with verified live URL, showcase clone URL disclosure, architecture layers, engineering decisions/challenges, and 5 `.webp` screenshots)
- **Skill Groups:** Organized into Frontend, Backend & APIs, Database & Cloud Storage, and Build & Development Workflow (`src/data/skills.ts`)

### 2. Remaining User Verification Items
- Display name, approved short intro (`src/data/profile.ts`), optional location/timezone & availability
- Direct contact email & PDF resume (`public/resume.pdf` -> `src/data/social.ts`)
- Remaining social URLs in `src/data/social.ts`:
  - `[x]` GitHub (`https://github.com/Sumit-Sha-DEV`)
  - `[ ]` LinkedIn profile URL
  - `[ ]` Instagram profile URL (if intended for public recruiter use)
  - `[ ]` Facebook profile URL (if intended for public recruiter use)
- Production Formspree variable: set `VITE_FORMSPREE_ENDPOINT` in `.env.local` and GitHub Actions **Variables**
- Optional education institution & graduation year (`src/data/profile.ts`)
- Build Wealth Realtors exact job title, employment type, dates, verified deliverables, and stack (`src/data/experience.ts`)
- Optional additional React / Next.js / CRM case studies (`src/data/projects.ts`)

### 3. Held Back Pending Evidence
- Unverified LOC or prior rough route/endpoint estimates (`31 routes`, `42 endpoints`, `14,500+ LOC` — replaced in `projects.ts` with verified architectural facts and `33` App Router pages / `11` backend modules / `14` API route files observed in the showcase repo)
- Quantified performance, revenue, or time-saved claims for jobs or projects

### 4. Do Not Disclose Publicly
- Non-SWE marketing work (`Meta Ads`, `social media management`)
- Proprietary business data, client PII, internal credentials, or NDA-restricted internals

---

## 1. Name, Identity & Professional Introduction

1. **What full display name should appear on the portfolio?** *(Mandatory)*
   - Answer: `______________________________`
2. **Approve or edit your 1–2 sentence Hero summary:** *(Mandatory)*
   - Draft in `src/data/profile.ts`: *"Software developer with experience building and maintaining web applications across React, Next.js, TypeScript, and Node.js, alongside real-estate business systems and workflow automation."*
   - Answer (write `Approve` or paste replacement): `______________________________`
3. **Location / Timezone to show for remote hiring (e.g., `India · IST / UTC+5:30`)?** *(Optional)*
   - Answer: `______________________________`
4. **Availability note (e.g., `Open to remote full-time roles`), if you want one shown?** *(Optional)*
   - Answer: `______________________________`

---

## 2. Contact & Resume Information

1. **Direct email address for recruiter inquiries:** *(Mandatory)*
   - Answer: `______________________________`
2. **LinkedIn profile URL:** *(Mandatory)*
   - Answer: `______________________________`
3. **Resume / CV:** *(Mandatory before launch)*
   - Will you add a file at `public/resume.pdf` or use an external URL?
   - Answer (file path or URL): `______________________________`
4. **Any other public developer link (X, portfolio domain, etc.)?** *(Optional)*
   - Answer: `______________________________`
5. **Confirm hosting URL:** Staying on `https://sumit-sha-dev.github.io/portfolio-v2/` or custom domain?
   - Answer: `______________________________`

---

## 3. Education Details

Degree confirmed: **B.Sc. in Computer Science**.

1. **Institution / University name (or write `Omit`):** *(Optional)*
   - Answer: `______________________________`
2. **Graduation year or range (or write `Omit`):** *(Optional)*
   - Answer: `______________________________`

---

## 4. Employment History

### Role 1 — Build Wealth Realtors *(Mandatory)*
1. **Exact job title:** `______________________________`
2. **Employment type** (`Full-time` / `Part-time` / `Contract` / `Freelance`): `______________________________`
3. **Start date (`Month YYYY`) & End date (`Month YYYY` or `Present`):** `______________________________`
4. **1–2 sentence engineering role summary:** `______________________________`
5. **3–5 software engineering responsibilities & concrete deliverables** *(exclude Meta Ads / social media)*:
   - `______________________________`
   - `______________________________`
   - `______________________________`
6. **Technologies actually used in this role:** `______________________________`
7. **Verifiable outcomes (only if factual; write `None` otherwise):** `______________________________`

### Additional Roles *(Optional — complete only if you want another job listed)*
- **Company / Title / Type / Dates:** `______________________________`
- **Engineering deliverables & stack:** `______________________________`

---

## 5. Featured Projects (Select 2–3 Best Projects)

Complete one block per project you want published. Leave unused project blocks blank.

### Project 1 *(Recommended: Real-Estate Full-Stack Web Application)*
- **Project name (public title):** `______________________________`
- **Current status** (`Production` / `Internal` / `In Development` / `Archived`): `______________________________`
- **Timeline (if verified):** `______________________________`
- **Short description (1–2 sentences):** `______________________________`
- **Problem solved & target users:** `______________________________`
- **Your exact role & contributions:** `______________________________`
- **Verified technology stack (exact frameworks, DB, ORM, auth, hosting):** `______________________________`
- **Architecture overview (frontend, API/backend, DB, auth, deployment):** `______________________________`
- **3–5 major implemented features:**
  - `______________________________`
  - `______________________________`
  - `______________________________`
- **1–2 engineering decisions (Decision -> Rationale -> Tradeoff):**
  - `______________________________`
- **1–2 technical challenges & solutions (Challenge -> Solution -> Outcome):**
  - `______________________________`
- **Verified outcomes (factual only, or `None`):** `______________________________`
- **GitHub repository URL (or write `Private / Proprietary`):** `______________________________`
- **Live URL (or write `Internal / Not public`):** `______________________________`
- **Screenshots / diagrams:** Where are the redacted files, or when will you add them to `src/assets/` / `public/`? `______________________________`
- **Public disclosure limits / NDA notes (if any):** `______________________________`

### Project 2 *(Recommended: Public React / Next.js or Full-Stack Project with Code + Live Link)*
- **Project name:** `______________________________`
- **Status & timeline:** `______________________________`
- **Short description:** `______________________________`
- **Problem & target users:** `______________________________`
- **Your role & verified stack:** `______________________________`
- **Architecture & major features:** `______________________________`
- **Engineering decisions & challenges solved:** `______________________________`
- **Verified outcomes:** `______________________________`
- **Repository URL & Live URL:** `______________________________`
- **Screenshots & disclosure notes:** `______________________________`

### Project 3 *(Optional — e.g., CRM System, Second Frontend App, or Apps Script Automation)*
- **Project name & status:** `______________________________`
- **Short description, problem & role:** `______________________________`
- **Verified stack, architecture & features:** `______________________________`
- **Decisions, challenges & outcomes:** `______________________________`
- **Repository URL, Live URL, screenshots & disclosure notes:** `______________________________`

---

## 6. Metrics Requiring Evidence (Real-Estate Web Application)

These reported numbers are currently **blocked from publication** (`publishable: false` in `src/data/projects.ts`) because the app repository is not in this workspace:

| Reported Metric | Status | Verification Needed |
| :--- | :--- | :--- |
| `31` application routes | Needs Evidence | Count of actual page/route files in router/app dir |
| `42` API endpoints | Needs Evidence | Count of distinct HTTP method + route handlers |
| `11` backend modules | Needs Evidence | List of the 11 backend module directories/services |
| `14,500+` lines of TypeScript | Needs Evidence | `cloc` / `tokei` TS line count excluding `node_modules` & build outputs |

1. **How would you like to handle these metrics?**
   - `[ ]` I will share the repository path/access or verified command outputs below.
   - `[ ]` Omit all codebase size metrics and publish architectural evidence only.
2. **Evidence / command output (if verifying):** `______________________________`
