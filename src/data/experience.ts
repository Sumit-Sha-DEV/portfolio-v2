import type { ExperienceSource } from '@/types/portfolio'

/**
 * Employment entries require verified role title, dates, and engineering deliverables
 * before `publishable` is enabled.
 */
export const experienceSources: readonly ExperienceSource[] = [
  {
    id: 'build-wealth-realtors',
    organization: 'Build Wealth Realtors',
    roleTitle: {
      value: '',
      status: 'not-provided',
    },
    employmentType: {
      value: '',
      status: 'not-provided',
    },
    period: {
      value: { start: '', end: '' },
      status: 'not-provided',
    },
    location: {
      value: '',
      status: 'not-provided',
    },
    summary: {
      value: '',
      status: 'not-provided',
    },
    engineeringResponsibilities: [
      { value: 'Website management and web development', status: 'confirmed' },
      { value: 'Real-estate business technology and CRM workflows', status: 'confirmed' },
      { value: 'Google Apps Script automation', status: 'confirmed' },
    ],
    secondaryOperationalContext: [
      { value: 'Digital operations and lead generation workflows', status: 'confirmed' },
      { value: 'Meta Ads and social media management (non-SWE)', status: 'not-suitable' },
    ],
    deliverables: [],
    achievements: [],
    technologies: [
      { value: 'Google Apps Script', status: 'confirmed' },
    ],
    publishable: false,
  },
]
