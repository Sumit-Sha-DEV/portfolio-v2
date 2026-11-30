import type { SkillGroup } from '@/types/portfolio'

/**
 * Technologies reflect the background provided for Phase 1.
 * `homepageVisible` separates core software engineering stack items from
 * supporting tools and non-SWE operational skills so the homepage stays focused.
 */
export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend Engineering',
    description: 'Primary UI, state, form validation, and styling technologies.',
    items: [
      { name: 'React', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'Next.js', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'TypeScript', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'JavaScript', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'Tailwind CSS', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'Vite', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'TanStack Query', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Redux Toolkit', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'React Hook Form', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Zod', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Motion (Framer Motion)', tier: 'supporting', status: 'confirmed', homepageVisible: false },
    ],
  },
  {
    id: 'backend-and-data',
    label: 'Backend, APIs & Data',
    description: 'Server-side application architecture, APIs, and persistence.',
    items: [
      { name: 'Node.js', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'Express.js', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'REST APIs', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'MongoDB', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'Mongoose', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Prisma', tier: 'supporting', status: 'confirmed', homepageVisible: true },
    ],
  },
  {
    id: 'platforms-and-tooling',
    label: 'Platforms, Storage & Tooling',
    description: 'Version control, cloud services, and deployment tooling.',
    items: [
      { name: 'Git', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'Firebase', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Supabase', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Cloudinary', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Web Application Deployment', tier: 'supporting', status: 'confirmed', homepageVisible: false },
    ],
  },
  {
    id: 'business-automation',
    label: 'Automation & Operations (Secondary Context)',
    description:
      'Business workflow and operations experience; kept out of primary homepage developer skill grids unless tied to a case study.',
    items: [
      {
        name: 'CRM Development',
        tier: 'operations-and-automation',
        status: 'confirmed',
        homepageVisible: false,
      },
      {
        name: 'Google Apps Script',
        tier: 'operations-and-automation',
        status: 'confirmed',
        homepageVisible: false,
      },
    ],
  },
]
