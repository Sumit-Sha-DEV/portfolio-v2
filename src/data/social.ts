import type { ContactSource, SocialProfileSource } from '@/types/portfolio'

/**
 * Centralized social, email, and resume configuration.
 *
 * Activation guide:
 * - Social links: paste full `https://` URL, optional `handle`, and set `status: 'confirmed'`.
 * - Direct email: set `contactSource.email` value and `status: 'confirmed'`.
 * - Resume PDF: place a verified PDF at `public/resume.pdf` (or set an `https://` link),
 *   set `contactSource.resumeUrl.value` to `'resume.pdf'` (or URL), and set `status: 'confirmed'`.
 *
 * Any entry kept as `'not-provided'` or empty/unsafe stays hidden from public views.
 */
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
  {
    id: 'instagram',
    label: 'Instagram',
    url: '',
    status: 'not-provided',
  },
  {
    id: 'facebook',
    label: 'Facebook',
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
