import type {
  ContactSource,
  EducationSource,
  ProfileSource,
  SocialProfileSource,
} from '@/types/portfolio'

export const profileSource: ProfileSource = {
  displayName: {
    value: '',
    status: 'not-provided',
  },
  primaryTitle: 'Full Stack Developer',
  secondaryPositioning: 'React, Next.js, TypeScript & Node.js Engineer',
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
    status: 'confirmed',
  },
]

export const socialProfileSources: readonly SocialProfileSource[] = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/Sumit-Sha-DEV',
    handle: 'Sumit-Sha-DEV',
    status: 'confirmed',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: '',
    status: 'not-provided',
  },
]

export const contactSource: ContactSource = {
  email: {
    value: '',
    status: 'not-provided',
  },
  resumeUrl: {
    value: '',
    status: 'not-provided',
  },
  inquiryNote:
    'Open to remote Full Stack, React, Next.js, and TypeScript software engineering roles.',
}
