# Phase 2 — User Verification Checklist

Complete the response placeholders below before Phase 3 (UI & visual implementation). Keep answers factual and concise—only confirmed details will be published in `src/data/`.

---

## 1. Personal Identity and Contact Information

### 1.1 Full Display Name
- **Required:** Exact name to display in the header, hero, resume link, and page metadata.
- **Why it matters:** Recruiters match your portfolio directly against your resume and LinkedIn.
- **Priority:** Mandatory
- **Your response:** `_[Enter your full display name]_`

### 1.2 Short Professional Introduction (1–2 sentences)
- **Required:** Confirmation or revision of your headline bio (focused on Full Stack / React / Next.js / TypeScript engineering).
- **Why it matters:** Sets the 5-second recruiter impression in the Hero section without inflated claims.
- **Priority:** Mandatory
- **Your response:** `_[Enter or approve preferred bio]_`

### 1.3 Work Location & Timezone
- **Required:** City/country and/or timezone overlap you want shown for remote roles.
- **Why it matters:** Remote hiring teams filter early by timezone overlap and work authorization region.
- **Priority:** Optional (Recommended)
- **Your response:** `_[Enter city/country/timezone or "Omit"]_`

### 1.4 Availability Status
- **Required:** Current availability (e.g., open to full-time remote roles, immediate/notice period).
- **Why it matters:** Helps recruiters gauge timeline fit immediately.
- **Priority:** Optional
- **Your response:** `_[Enter availability or "Omit"]_`

---

## 2. Professional Experience Verification

### 2.1 Build Wealth Realtors — Role & Timeline
- **Required:** Exact job title, employment type (full-time/contract/part-time), start month/year, and end month/year (or `Present`).
- **Why it matters:** Recruiters expect clear chronology and accurate role titles; unverified titles/dates cannot be published.
- **Priority:** Mandatory
- **Your response:**
  - Job Title: `_[Enter exact title]_`
  - Employment Type: `_[Full-time / Contract / Freelance]_`
  - Start Date: `_[Month YYYY]_`
  - End Date: `_[Month YYYY or Present]_`

### 2.2 Build Wealth Realtors — Software Engineering Responsibilities & Deliverables
- **Required:** 3–5 concrete engineering bullets (e.g., web apps built/maintained, CRM tooling, automation scripts, integrations) separate from Meta Ads / social media tasks.
- **Why it matters:** Keeps your positioning firmly anchored in Software Engineering rather than digital marketing.
- **Priority:** Mandatory
- **Your response:**
  - `_[Engineering responsibility / deliverable 1]_`
  - `_[Engineering responsibility / deliverable 2]_`
  - `_[Engineering responsibility / deliverable 3]_`

### 2.3 Build Wealth Realtors — Technologies Used & Verifiable Outcomes
- **Required:** Confirmed stack used in this role and any measurable, verifiable outcomes (do not guess numbers).
- **Why it matters:** Prevents attributing technologies or metrics to a role without proof.
- **Priority:** Mandatory (Stack) / Optional (Metrics)
- **Your response:**
  - Technologies: `_[Comma-separated verified stack]_`
  - Verifiable Outcomes: `_[Factual outcomes or "None to publish"]_`

### 2.4 Any Additional Roles (If Applicable)
- **Required:** Company, title, dates, and engineering deliverables for any other relevant roles.
- **Why it matters:** Ensures your work history is complete and consistent with your resume.
- **Priority:** Optional (Mandatory if listing other roles)
- **Your response:** `_[Enter additional roles or "None"]_`

### 2.5 Education Details
- **Required:** Institution name and graduation year for your **B.Sc. in Computer Science** (confirm if you want both shown).
- **Why it matters:** Completes the standard recruiter education check cleanly.
- **Priority:** Optional (Degree itself is already confirmed)
- **Your response:**
  - Institution: `_[Enter college/university or "Omit"]_`
  - Graduation Year: `_[YYYY or "Omit"]_`

---

## 3. Project Selection

### 3.1 Final Featured Projects (Recommended: 2 to 3 total)
- **Required:** Confirm which projects to feature on the portfolio:
  1. Real-Estate Full-Stack Web Application (Flagship candidate)
  2. Additional React / Next.js / Full-Stack project #1 (specify name)
  3. Additional React / Next.js / Full-Stack project #2 or CRM/Automation highlight (specify name)
- **Why it matters:** Curating 2–3 high-signal projects beats listing every experiment or non-SWE task.
- **Priority:** Mandatory
- **Your response:**
  - Project 1: `_[Confirm Real-Estate Web App or specify name]_`
  - Project 2: `_[Enter project name]_`
  - Project 3 (optional): `_[Enter project name or "None"]_`

---

## 4. Project Repository and Deployment Links

### 4.1 Links & Public Disclosure Rules
- **Required:** For each selected project, provide GitHub repository URL, live deployment URL, and whether proprietary/NDA restrictions apply.
- **Why it matters:** Technical reviewers want to inspect live demos and/or source code; private company apps must be labeled honestly without broken links.
- **Priority:** Mandatory
- **Your response:**
  - Project 1 — Repo URL: `_[URL or "Private / Proprietary"]_` | Live URL: `_[URL or "Internal / Not public"]_`
  - Project 2 — Repo URL: `_[URL or "Private"]_` | Live URL: `_[URL or "None"]_`
  - Project 3 — Repo URL: `_[URL or "Private"]_` | Live URL: `_[URL or "None"]_`

---

## 5. Project Architecture and Feature Verification

### 5.1 Case Study Technical Details (Per Selected Project)
- **Required:** For each selected project, confirm:
  - Problem being solved & intended users
  - Your exact role/ownership
  - Verified technology stack
  - High-level architecture & key modules
  - 3–5 major implemented features
  - 1–2 concrete engineering decisions (and tradeoffs) + technical challenges solved
- **Why it matters:** Differentiates you as a senior-minded Full Stack / React engineer rather than a template builder.
- **Priority:** Mandatory for featured case studies
- **Your response:** `_[Provide details per project or attach repo paths for inspection]_`

---

## 6. Screenshots and Visual Assets

### 6.1 Project Screenshots & Diagrams
- **Required:** 2–4 clean screenshots (desktop/mobile) or architecture diagrams per featured project, with any sensitive client/business data redacted.
- **Why it matters:** Visual proof makes case studies immediately scannable for recruiters and hiring managers.
- **Priority:** Mandatory for featured projects (at least 1–2 per project)
- **Your response:** `_[Confirm file paths / availability or "Will provide in Phase 3 prep"]_`

---

## 7. Metrics Verification

### 7.1 Real-Estate Web Application Reported Metrics
- **Required:** Provide local repository access/path or run the verification commands in `docs/PHASE_2_PROJECT_EVIDENCE_MATRIX.md` and paste exact counts for:
  - Application routes (reported: 31)
  - API endpoints (reported: 42)
  - Backend modules (reported: 11)
  - Lines of TypeScript (reported: 14,500+)
- **Why it matters:** These metrics **cannot** be published until verified from the actual codebase (the source repository is not present in this workspace).
- **Priority:** Mandatory if you want these metrics published (otherwise they stay omitted)
- **Your response:**
  - Repo available for local audit?: `_[Yes (path/URL) / No — omit unverified metrics]_`
  - Verified Route Count: `_[Exact count + method]_`
  - Verified Endpoint Count: `_[Exact count + method]_`
  - Verified Backend Modules: `_[Exact count + module list]_`
  - Verified TypeScript LOC: `_[Exact cloc/tokei output]_`

---

## 8. Resume Availability

### 8.1 Resume / CV File or Link
- **Required:** Confirm whether you will add a PDF resume (e.g., `public/resume.pdf`) or provide an external link, and ensure it matches your verified dates/titles.
- **Why it matters:** Direct resume access is one of the top recruiter actions on a developer portfolio.
- **Priority:** Mandatory before launch
- **Your response:** `_[Provide PDF / link status]_`

---

## 9. LinkedIn and Contact Information

### 9.1 Direct Contact & Social Links
- **Required:**
  - Direct contact email address for job inquiries
  - LinkedIn profile URL
  - Any other technical profile you want linked (GitHub `https://github.com/Sumit-Sha-DEV` is already confirmed)
- **Why it matters:** Recruiters need frictionless contact paths; a static GitHub Pages portfolio should not rely on a fake contact form.
- **Priority:** Mandatory (Email + LinkedIn)
- **Your response:**
  - Contact Email: `_[Enter email]_`
  - LinkedIn URL: `_[Enter LinkedIn URL]_`
  - Other Links (optional): `_[Enter URLs or "None"]_`

---

## 10. Additional Information Needed Before Publication

### 10.1 Open Graph Preview Image & Domain Preference
- **Required:**
  - Confirm whether deployment stays at `https://sumit-sha-dev.github.io/portfolio-v2/` or will use a custom domain.
  - Confirm any public disclosure constraints (company NDA, client names, or screenshot redactions).
- **Why it matters:** Determines canonical SEO URLs, `vite.config.ts` `base` path, and safe public disclosures.
- **Priority:** Mandatory before deployment
- **Your response:**
  - Domain: `_[Confirm GitHub Pages subpath or custom domain]_`
  - Disclosure / NDA Constraints: `_[List constraints or "None"]_`
