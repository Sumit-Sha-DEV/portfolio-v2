import type { EducationSource, ProfileSource } from '@/types/portfolio'

/**
 * Core developer profile source.
 * Promote fields to `status: 'confirmed'` only after user verification
 * (see `docs/PHASE_6_VERIFICATION_CHECKLIST.md`).
 */
export const profileSource: ProfileSource = {
  displayName: {
    value: '',
    status: 'not-provided',
  },
  primaryTitle: 'Full Stack Developer',
  secondaryPositioning: 'React · Next.js · TypeScript · Node.js',
  targetRoles: [
    'Full Stack Developer',
    'React Developer',
    'Next.js Developer',
    'Frontend Developer',
    'JavaScript / TypeScript Developer',
    'Software Engineer',
  ],
  summary: {
    value:
      'Software developer with experience building and maintaining web applications across React, Next.js, TypeScript, and Node.js, alongside real-estate business systems and workflow automation.',
    status: 'pending-verification',
  },
  location: {
    value: '',
    status: 'not-provided',
  },
  availability: {
    value: '',
    status: 'not-provided',
  },
}

export const educationSources: readonly EducationSource[] = [
  {
    id: 'bsc-computer-science',
    degree: 'B.Sc. in Computer Science',
    institution: {
      value: '',
      status: 'not-provided',
    },
    period: {
      value: { start: '', end: '' },
      status: 'not-provided',
    },
    status: 'confirmed',
  },
]
