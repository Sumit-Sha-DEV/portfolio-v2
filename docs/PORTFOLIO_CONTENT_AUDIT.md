# Portfolio Content Audit (Internal Development Reference)

> **Important:** This is an internal content-integrity document. Do **not** publish unverified claims, placeholder numbers, or audit notes to the public portfolio UI. Public components must read only verified fields through the selector helpers in `src/lib/content.ts`.

---

## 1. CONFIRMED

The following facts are directly supported by the project brief and repository inspection:

- **Target Roles:** Full Stack Developer, React Developer, Next.js Developer, Frontend Developer, JavaScript/TypeScript Developer, Software Engineer (remote software development focus).
- **Education:** B.Sc. in Computer Science.
- **GitHub Account & Repository:**
  - GitHub handle / namespace: `Sumit-Sha-DEV` (verified via `.git/config` remote `https://github.com/Sumit-Sha-DEV/portfolio-v2.git`)
  - Hosting target: GitHub Pages (`https://sumit-sha-dev.github.io/portfolio-v2/`)
- **Current Professional Context:**
  - Organization: **Build Wealth Realtors**
  - Confirmed areas of work: website management, web development, real-estate business technology, lead generation, Meta Ads, social media management, CRM workflows, Google Apps Script automation, and digital operations.
- **Technology Exposure (requiring evidence-based tiering):**
  - Frontend: React, Next.js, TypeScript, JavaScript, Tailwind CSS, Vite, Redux Toolkit, TanStack Query, React Hook Form, Zod, Motion (Framer Motion)
  - Backend & Data: Node.js, Express.js, MongoDB, Mongoose, Prisma, REST APIs
  - Cloud / Tooling / Automation: Git, Cloudinary, Firebase, Supabase, Google Apps Script, CRM development, web application deployment
- **Confirmed Architectural Problem Domains (Real-Estate Web Application Context):**
  - Application areas reported as part of the project scope: frontend application architecture, backend API architecture, authentication, authorization, database design, property management, application workflows, and deployment.

---

## 2. NEEDS VERIFICATION

The following items were mentioned in context or inferred from Git metadata and **must be verified before appearing publicly**:

### A. Identity & Profile Details
- **Full Display Name:** Confirm exact preferred public name (e.g., whether to display "Sumit Sha" or a different full name).
- **Primary & Secondary Headlines:** Confirm final wording once primary project evidence is locked.
- **Work Location / Timezone:** Confirm city/country or remote timezone overlap preferences (e.g., IST / UTC+5:30).

### B. Employment Details (Build Wealth Realtors & Any Prior Roles)
- **Exact Job Title(s):** Confirm official title (e.g., Software Developer / Web Developer / Full Stack Developer) rather than assuming one.
- **Employment Dates:** Start date and current status (`Present` or end date) for Build Wealth Realtors and any previous roles.
- **Employment Type:** Full-time, contract, or freelance.
- **Specific Engineering Responsibilities & Outcomes:** Verify concrete technical deliverables (apps built, migrations, integrations, reliability improvements) that can be stated accurately without marketing fluff.

### C. Reported Real-Estate Web Application Metrics
The following figures were reported for the real-estate web application and **must be independently verified against the actual codebase before publication**:
- **31 application routes** — verify by inspecting the router/app directory (`src/` or `app/`).
- **42 API endpoints** — verify by counting route handlers/controllers in the backend codebase.
- **11 backend modules** — verify by inspecting backend module/domain folders.
- **14,500+ lines of TypeScript** — verify using `cloc` / `tokei` / script excluding `node_modules`, build artifacts, and generated files.

### D. Project Candidates Requiring Evaluation & Evidence
1. **Real-Estate Web Application** (Highest priority candidate — strong full-stack relevance if verified)
2. **CRM Development Project(s)** (Evaluate technical ownership: custom full-stack app vs. configured tool/script)
3. **Google Apps Script Automation** (Evaluate as a supporting engineering/automation highlight or omit if non-SWE-heavy)
4. **React & Frontend Projects** (Inventory specific repos/apps to select 1–2 strong frontend/UI depth pieces)

---

## 3. NOT PROVIDED

The following essential portfolio assets and details have **not** been provided yet:

- **Missing Project Screenshots:** No UI screenshots, architecture diagrams, or system workflow visuals exist in `public/` or `src/assets/` for any candidate project.
- **Missing Live URLs:** No production or staging deployment URLs have been provided for any project.
- **Missing Repository Links:** No GitHub repository URLs (other than `portfolio-v2` itself) have been provided; need to clarify which projects are public open-source vs. private/proprietary.
- **Missing Employment Dates:** No start/end months or years for Build Wealth Realtors or any other role.
- **Missing Quantified Achievements:** No verified performance metrics, load-time gains, conversion lifts, hours saved, or uptime figures exist for employment or projects.
- **Missing Contact & Recruiter Assets:**
  - Direct contact email address
  - LinkedIn profile URL
  - Resume / CV PDF file (or external link)
  - Social / Open Graph preview image (`og-preview.png`)
- **Missing Education Details:** University/college name and graduation year for the B.Sc. in Computer Science (optional, confirm whether to include).

---

## 4. DO NOT INVENT

Future agents and contributors are strictly prohibited from fabricating:

- Employment start/end dates or unconfirmed job titles
- Unverified codebase metrics (do **not** publish `31 routes`, `42 endpoints`, `11 modules`, `14,500+ LOC` until verified directly from the repo)
- Business or user metrics (e.g., "10,000+ users", "40% faster load times", "saved 20 hours/week", revenue impact)
- Fake client or manager testimonials
- Fake skill proficiency percentages or rating bars (e.g., "React 95%")
- Unconfirmed security implementations (e.g., claiming JWT refresh rotation, RBAC middleware, or specific encryption details without reading the source code)
- Unconfirmed database schemas, indexing strategies, or cloud providers
- Fictional project case studies or placeholder "demo" repos presented as real production work

---

## 5. Recommended Additional Evidence to Collect Before Phase 2/3

To turn candidate projects into credible, interview-winning case studies, collect:

1. **Repository Access or Codebase Audit Output** for the real-estate web app (to verify route count, endpoint count, module boundaries, schema models, auth approach, and TypeScript LOC).
2. **2–4 Clean Screenshots per Selected Project** (redacting any sensitive client/business data if proprietary).
3. **Public Live URLs and/or GitHub Repo Links** (or explicit "Private / Proprietary Production System" framing with architectural walkthroughs if source cannot be shared).
4. **Confirmed Employment Record:** Exact title(s), month/year dates, and 3–4 concrete technical bullets for Build Wealth Realtors.
5. **Recruiter Essentials:** Final display name, professional email, LinkedIn URL, and an up-to-date PDF resume.
6. **1–2 Focused Frontend/React Projects** (with public GitHub repos and live demos) to complement the full-stack real-estate case study for React/Frontend/Next.js roles.
