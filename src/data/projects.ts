import type { ProjectCaseStudySource } from '@/types/portfolio'

/**
 * Project candidates audited in Phase 2 (`docs/PHASE_2_PROJECT_EVIDENCE_MATRIX.md`).
 * Entries remain `publishable: false` until architecture, repository/live evidence,
 * screenshots, and any reported metrics are verified with the repository owner.
 */
export const projectSources: readonly ProjectCaseStudySource[] = [
  {
    id: 'real-estate-web-app',
    slug: 'real-estate-web-application',
    name: 'Real-Estate Web Application (Candidate)',
    shortDescription: {
      value:
        'Full-stack real-estate web application covering property management, authentication, authorization, and operational workflows.',
      status: 'pending-verification',
    },
    problem: {
      value: '',
      status: 'not-provided',
    },
    targetUsers: {
      value: '',
      status: 'not-provided',
    },
    solution: {
      value: '',
      status: 'not-provided',
    },
    role: {
      value: '',
      status: 'not-provided',
    },
    technologyStack: [
      { value: 'TypeScript', status: 'pending-verification' },
    ],
    architecture: {
      value:
        'Reported scope includes frontend application architecture, backend API architecture, authentication, authorization, database design, property management, workflows, and deployment.',
      status: 'pending-verification',
    },
    majorFeatures: [],
    engineeringDecisions: [],
    technicalChallenges: [],
    screenshots: [],
    verifiedOutcomes: [],
    metrics: [
      { label: 'Application Routes (Reported)', value: '31', status: 'pending-verification' },
      { label: 'API Endpoints (Reported)', value: '42', status: 'pending-verification' },
      { label: 'Backend Modules (Reported)', value: '11', status: 'pending-verification' },
      { label: 'TypeScript LOC (Reported)', value: '14,500+', status: 'pending-verification' },
    ],
    disclosureLimitations: {
      value: '',
      status: 'not-provided',
    },
    projectStatus: 'evaluation-candidate',
    featured: true,
    publishable: false,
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
