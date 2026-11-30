import type { ProjectCaseStudySource } from '@/types/portfolio'

/**
 * Portfolio projects and candidate entries.
 * `build-wealth-realtors-website` is populated strictly from verified live/clone URLs
 * and direct inspection of `https://github.com/buildwealthrealtorspvtltd/BWR-Website`.
 * Remaining candidates stay `publishable: false` until verified.
 */
export const projectSources: readonly ProjectCaseStudySource[] = [
  {
    id: 'real-estate-web-app',
    slug: 'build-wealth-realtors-website',
    name: 'Build Wealth Realtors Website',
    category: {
      value: 'Full-Stack Real-Estate Platform',
      status: 'confirmed',
    },
    shortDescription: {
      value:
        'Full-stack real-estate web application with Next.js App Router, an Express 5 REST API, MongoDB/Mongoose data models, role-based dashboards, and Cloudinary media workflows.',
      status: 'confirmed',
    },
    overview: {
      value:
        'Multi-role real-estate platform connecting public property discovery and inquiry workflows with authenticated user favorites, agent listing management, and administrative approval, team, and careers controls.',
      status: 'confirmed',
    },
    problem: {
      value:
        'Real-estate listings spanning residential, commercial, land, industrial, agricultural, and warehouse categories require structured property metadata, moderated listing approvals, agent assignment, and direct inquiry routing across public visitors and internal teams.',
      status: 'confirmed',
    },
    targetUsers: {
      value:
        'Property buyers and renters browsing listings, real-estate agents managing pending/live inventory, and administrators moderating approvals, team directories, and job postings.',
      status: 'confirmed',
    },
    solution: {
      value:
        'Separated Next.js 16 frontend and Express 5 TypeScript REST backend backed by MongoDB Atlas, combining React Hook Form + Zod validation, TanStack Query caching, JWT/Google OAuth session handling, and signed Cloudinary media uploads.',
      status: 'confirmed',
    },
    role: {
      value: '',
      status: 'not-provided',
    },
    technologyStack: [
      { value: 'Next.js 16', status: 'confirmed' },
      { value: 'React 19', status: 'confirmed' },
      { value: 'TypeScript', status: 'confirmed' },
      { value: 'Tailwind CSS v4', status: 'confirmed' },
      { value: 'TanStack Query', status: 'confirmed' },
      { value: 'React Hook Form', status: 'confirmed' },
      { value: 'Zod', status: 'confirmed' },
      { value: 'Node.js', status: 'confirmed' },
      { value: 'Express 5', status: 'confirmed' },
      { value: 'MongoDB', status: 'confirmed' },
      { value: 'Mongoose', status: 'confirmed' },
      { value: 'Cloudinary', status: 'confirmed' },
      { value: 'Google OAuth', status: 'confirmed' },
    ],
    architecture: {
      value:
        'Split monorepo separating the Next.js 16 App Router client (`Client/`) from a modular Express 5 TypeScript API (`Server/`), configured for cPanel / CloudLinux Phusion Passenger hosting with internal loopback SSR communication.',
      status: 'confirmed',
    },
    architectureLayers: [
      {
        value: {
          layer: 'Frontend Application (Next.js 16 App Router)',
          summary:
            '33 App Router pages across public property/company routes and authenticated user, agent, and admin dashboards, using TanStack Query, React Hook Form + Zod, and a custom Cloudinary image loader.',
          components: ['Next.js 16', 'React 19', 'TanStack Query', 'Tailwind CSS v4'],
        },
        status: 'confirmed',
      },
      {
        value: {
          layer: 'Backend REST API (Express 5)',
          summary:
            '11 domain modules and 14 route files exposing versioned `/api/v1/*` endpoints with Helmet, CORS, rate limiting, HPP, MongoDB query sanitization, compression, and 5-minute API response caching on property search/autosuggest.',
          components: ['Express 5', 'Zod', 'helmet', 'express-rate-limit', 'apicache'],
        },
        status: 'confirmed',
      },
      {
        value: {
          layer: 'Database & Domain Models (MongoDB / Mongoose)',
          summary:
            'Mongoose schemas modeling multi-category properties (commercial and land feature sub-schemas), users, OTP tokens, favorites, inquiries, jobs, team members, reels, and admin audit logs.',
          components: ['MongoDB', 'Mongoose'],
        },
        status: 'confirmed',
      },
      {
        value: {
          layer: 'Authentication & Authorization',
          summary:
            'Email/password auth with bcrypt, email OTP verification/reset via Nodemailer, Google OAuth 2.0 verification, JWT access/refresh token rotation, and `USER` / `AGENT` / `ADMIN` role guards.',
          components: ['jsonwebtoken', 'bcrypt', 'google-auth-library', 'Nodemailer'],
        },
        status: 'confirmed',
      },
      {
        value: {
          layer: 'Media & Deployment (Cloudinary + cPanel Passenger)',
          summary:
            'Signed Cloudinary uploads and Multer middleware paired with Next.js `standalone` output and separate frontend/backend cPanel Passenger processes.',
          components: ['Cloudinary', 'Multer', 'cPanel / Phusion Passenger'],
        },
        status: 'confirmed',
      },
    ],
    majorFeatures: [
      {
        value: 'Multi-category property search, autosuggest, and detailed specification views',
        status: 'confirmed',
      },
      {
        value: 'Role-based User, Agent, and Admin dashboards with property approval workflows',
        status: 'confirmed',
      },
      {
        value: 'Email/OTP registration, password recovery, and Google OAuth 2.0 sign-in',
        status: 'confirmed',
      },
      {
        value: 'Signed Cloudinary image galleries, cover selection, and reel uploads',
        status: 'confirmed',
      },
      {
        value: 'Saved favorites, property inquiries, team directory, careers, and audit logs',
        status: 'confirmed',
      },
    ],
    engineeringDecisions: [
      {
        value: {
          decision: 'Singleton refresh-token promise inside custom fetch client',
          context:
            'Multiple TanStack Query requests on dashboard pages can receive 401 responses simultaneously when an access token expires.',
          rationale:
            'Deduplicating `/api/v1/auth/refresh` through a shared `refreshPromise` prevents concurrent refresh storms and retries each failed request once.',
          tradeoff:
            'Requires routing client API calls through the custom `clientFetch` wrapper rather than ad-hoc fetch calls.',
        },
        status: 'confirmed',
      },
      {
        value: {
          decision: 'Standalone Next.js output with resource-capped cPanel configuration',
          context:
            'Target CloudLinux shared hosting enforces a 2 GB RAM ceiling and 100-process limit (`NPROC`) alongside Hairpin NAT restrictions on public self-requests.',
          rationale:
            'Configured `output: "standalone"`, disk-backed ISR (`cacheMaxMemorySize: 0`), single-CPU worker caps, and internal `127.0.0.1:5000` SSR API calls.',
          tradeoff:
            'Trades in-memory ISR caching for predictable process and memory usage on shared hosting.',
        },
        status: 'confirmed',
      },
    ],
    technicalChallenges: [
      {
        value: {
          challenge: 'Phusion Passenger 503 boot timeouts during MongoDB Atlas startup',
          approach:
            'Decoupled HTTP server socket binding from async database connection initialization in `Server/src/server.ts`.',
          solution:
            'Bound the Express listener immediately and exposed a non-blocking `GET /api/health` endpoint reporting database connection state.',
        },
        status: 'confirmed',
      },
      {
        value: {
          challenge: 'Express 5 read-only `req.query` incompatibility with sanitization middleware',
          approach:
            'Adapted request query handling in `Server/src/app.ts` prior to `express-mongo-sanitize` and `hpp`.',
          solution:
            'Redefined `req.query` as a writable cloned object in a pre-middleware hook so sanitization runs cleanly on Express 5.',
        },
        status: 'confirmed',
      },
    ],
    screenshots: [
      {
        path: 'screenshots/homepage.webp',
        alt: 'Build Wealth Realtors homepage featuring property search bar, navigation, and featured property reel',
        caption: 'Public landing page with Buy/Rent search and embedded hero reel',
        status: 'confirmed',
      },
      {
        path: 'screenshots/property-listings.webp',
        alt: 'Build Wealth Realtors property listings grid with category filters and pricing cards',
        caption: 'Filterable property inventory across commercial, land, and industrial listings',
        status: 'confirmed',
      },
      {
        path: 'screenshots/property-details.webp',
        alt: 'Build Wealth Realtors property details page showing multi-photo gallery, specifications, and pricing',
        caption: 'Property detail view with multi-photo gallery and structured specification grid',
        status: 'confirmed',
      },
      {
        path: 'screenshots/search-filters.webp',
        alt: 'Build Wealth Realtors interactive property search bar with category chips and budget range filter',
        caption: 'Interactive search and Min/Max budget filter controls',
        status: 'confirmed',
      },
      {
        path: 'screenshots/admin-dashboard.webp',
        alt: 'Build Wealth Realtors Admin Console displaying approval queues, property management links, and Hero Reel Manager',
        caption: 'Role-based Admin Console for listing approvals, user/team controls, and Hero Reel uploads',
        status: 'confirmed',
      },
    ],
    liveUrl: {
      value: 'https://buildwealthrealtors.com/',
      status: 'confirmed',
    },
    repositoryUrl: {
      value: 'https://github.com/buildwealthrealtorspvtltd/BWR-Website',
      status: 'confirmed',
    },
    repositoryVisibility: {
      value: 'public',
      status: 'confirmed',
    },
    repositoryDisclosure: {
      value:
        "Personal showcase clone. The company's canonical source repository is maintained separately under its own GitHub account.",
      status: 'confirmed',
    },
    verifiedOutcomes: [],
    metrics: [
      { label: 'App Router Pages', value: '33', status: 'confirmed' },
      { label: 'Backend Modules', value: '11', status: 'confirmed' },
      { label: 'API Route Files', value: '14', status: 'confirmed' },
    ],
    disclosureLimitations: {
      value:
        "The linked GitHub repository is a personal showcase clone. The company's canonical source repository is maintained separately under its own GitHub account. Personal role title and business outcomes remain omitted pending confirmation.",
      status: 'confirmed',
    },
    projectStatus: 'production',
    featured: true,
    publishable: true,
  },
  {
    id: 'crm-workflow-system',
    slug: 'crm-workflow-system',
    name: 'CRM Development & Workflow System (Candidate)',
    shortDescription: {
      value:
        'CRM development and business workflow tooling supporting real-estate operations.',
      status: 'pending-verification',
    },
    technologyStack: [],
    majorFeatures: [],
    engineeringDecisions: [],
    technicalChallenges: [],
    screenshots: [],
    verifiedOutcomes: [],
    metrics: [],
    projectStatus: 'evaluation-candidate',
    featured: false,
    publishable: false,
  },
  {
    id: 'apps-script-automation',
    slug: 'google-apps-script-automation',
    name: 'Google Apps Script Automation (Candidate)',
    shortDescription: {
      value: 'Operational workflow automation built with Google Apps Script.',
      status: 'pending-verification',
    },
    technologyStack: [{ value: 'Google Apps Script', status: 'confirmed' }],
    majorFeatures: [],
    engineeringDecisions: [],
    technicalChallenges: [],
    screenshots: [],
    verifiedOutcomes: [],
    metrics: [],
    projectStatus: 'evaluation-candidate',
    featured: false,
    publishable: false,
  },
  {
    id: 'react-frontend-projects',
    slug: 'react-frontend-projects',
    name: 'React / Next.js & Frontend Projects (Candidate Pool)',
    shortDescription: {
      value: 'React, Next.js, and frontend projects pending inventory and verification.',
      status: 'pending-verification',
    },
    technologyStack: [],
    majorFeatures: [],
    engineeringDecisions: [],
    technicalChallenges: [],
    screenshots: [],
    verifiedOutcomes: [],
    metrics: [],
    projectStatus: 'evaluation-candidate',
    featured: false,
    publishable: false,
  },
]
