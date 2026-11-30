import type { SeoConfig } from '@/types/portfolio'

export const seoConfig: SeoConfig = {
  siteName: 'Developer Portfolio',
  defaultTitle: 'Full Stack Developer Portfolio | React, Next.js & TypeScript',
  titleTemplate: '%s | Developer Portfolio',
  description:
    'Personal software engineering portfolio showcasing production-oriented React, Next.js, TypeScript, and full-stack web application architecture.',
  canonicalOrigin: 'https://sumit-sha-dev.github.io',
  basePath: '/portfolio-v2/',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    imagePath: {
      value: '',
      status: 'not-provided',
    },
  },
  twitter: {
    card: 'summary_large_image',
  },
}
