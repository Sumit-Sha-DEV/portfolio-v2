import type { SkillGroup } from '@/types/portfolio'

/**
 * Technologies supported by confirmed background and project evidence.
 * Organized into balanced engineering groups for recruiter scanning without
 * fabricated ratings or percentages. `homepageVisible` separates core developer
 * categories from secondary operational tooling.
 */
export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend Engineering',
    description:
      'Component architecture, static typing, state management, schema-validated forms, and utility-first UI.',
    items: [
      { name: 'React', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'Next.js', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'TypeScript', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'JavaScript', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'Tailwind CSS', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'TanStack Query', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Redux Toolkit', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'React Hook Form', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Zod', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Motion (Framer Motion)', tier: 'supporting', status: 'confirmed', homepageVisible: false },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    description:
      'Server-side application structure, REST endpoint design, request validation, and auth integration.',
    items: [
      { name: 'Node.js', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'Express.js', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'REST APIs', tier: 'core', status: 'confirmed', homepageVisible: true },
    ],
  },
  {
    id: 'database-storage',
    label: 'Database & Cloud Storage',
    description:
      'Document and relational data modeling, cloud-hosted backends, and external media pipelines.',
    items: [
      { name: 'MongoDB', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'Mongoose', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Prisma', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Firebase', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Supabase', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Cloudinary', tier: 'supporting', status: 'confirmed', homepageVisible: true },
    ],
  },
  {
    id: 'workflow-tooling',
    label: 'Build & Development Workflow',
    description:
      'Version control, modern frontend bundling, and static or Node application deployment.',
    items: [
      { name: 'Git', tier: 'core', status: 'confirmed', homepageVisible: true },
      { name: 'Vite', tier: 'supporting', status: 'confirmed', homepageVisible: true },
      { name: 'Web Application Deployment', tier: 'supporting', status: 'confirmed', homepageVisible: true },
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
