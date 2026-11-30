import { describe, expect, it } from 'vitest'
import { experienceSources } from '@/data/experience'
import {
  educationSources,
  profileSource,
} from '@/data/profile'
import { projectSources } from '@/data/projects'
import { seoConfig } from '@/data/seo'
import { skillGroups } from '@/data/skills'
import { contactSource, socialProfileSources } from '@/data/social'
import {
  getRelatedProjects,
  isConfirmed,
  pickConfirmed,
  resolvePublicAsset,
  sanitizeExternalUrl,
  toPublicContact,
  toPublicEducationList,
  toPublicExperienceList,
  toPublicProfile,
  toPublicProjects,
  toPublicSeoConfig,
  toPublicSkillGroups,
  toPublicSocialProfiles,
} from '@/lib/content'
import type {
  ExperienceSource,
  ProjectCaseStudySource,
} from '@/types/portfolio'

describe('verification gating and public content selectors', () => {
  it('gates unverified fields in primitive helpers', () => {
    expect(isConfirmed({ value: 'ok', status: 'confirmed' })).toBe(true)
    expect(isConfirmed({ value: 'pending', status: 'pending-verification' })).toBe(
      false,
    )
    expect(pickConfirmed({ value: '', status: 'not-provided' })).toBeNull()
    expect(pickConfirmed({ value: 'Meta Ads', status: 'not-suitable' })).toBeNull()
  })

  it('publishes only verified flagship project while gating unverified candidates and fields', () => {
    const publicProjects = toPublicProjects(projectSources)
    expect(publicProjects.map((project) => project.slug)).toEqual([
      'build-wealth-realtors-website',
    ])

    const bwr = publicProjects[0]
    expect(bwr?.liveUrl).toBe('https://buildwealthrealtors.com/')
    expect(bwr?.repositoryUrl).toBe(
      'https://github.com/buildwealthrealtorspvtltd/BWR-Website',
    )
    expect(bwr?.repositoryVisibility).toBe('public')
    expect(bwr?.repositoryDisclosure).toContain('Personal showcase clone')
    expect(bwr?.role).toBeNull()
    expect(bwr?.screenshots.map((shot) => shot.src)).toEqual([
      `${import.meta.env.BASE_URL}screenshots/homepage.webp`,
      `${import.meta.env.BASE_URL}screenshots/property-listings.webp`,
      `${import.meta.env.BASE_URL}screenshots/property-details.webp`,
      `${import.meta.env.BASE_URL}screenshots/search-filters.webp`,
      `${import.meta.env.BASE_URL}screenshots/admin-dashboard.webp`,
    ])
    expect(bwr?.verifiedOutcomes).toEqual([])

    expect(toPublicExperienceList(experienceSources)).toEqual([])

    const publicProfile = toPublicProfile(profileSource)
    expect(publicProfile.displayName).toBeNull()
    expect(publicProfile.summary).toBeNull()
    expect(publicProfile.location).toBeNull()

    const publicContact = toPublicContact(contactSource)
    expect(publicContact.email).toBeNull()
    expect(publicContact.resumeUrl).toBeNull()

    const publicSocial = toPublicSocialProfiles(socialProfileSources)
    expect(publicSocial.map((item) => item.id)).toEqual(['github'])

    const publicEducation = toPublicEducationList(educationSources)
    expect(publicEducation).toHaveLength(1)
    expect(publicEducation[0]?.degree).toBe('B.Sc. in Computer Science')
    expect(publicEducation[0]?.institution).toBeNull()
  })

  it('filters homepage skills cleanly into domain groups separate from secondary operational items', () => {
    const homepageGroups = toPublicSkillGroups(skillGroups, {
      homepageOnly: true,
    })
    expect(homepageGroups.map((group) => group.id)).toEqual([
      'frontend',
      'backend',
      'database-storage',
      'workflow-tooling',
    ])

    const allSkillNames = homepageGroups.flatMap((group) =>
      group.items.map((item) => item.name),
    )

    expect(allSkillNames).toContain('React')
    expect(allSkillNames).toContain('TypeScript')
    expect(allSkillNames).toContain('Node.js')
    expect(allSkillNames).toContain('MongoDB')
    expect(allSkillNames).not.toContain('Google Apps Script')
    expect(allSkillNames).not.toContain('CRM Development')
  })

  it('strips unverified metrics, screenshots, and non-suitable fields from publishable records', () => {
    const mixedProject: ProjectCaseStudySource = {
      id: 'sample-project',
      slug: 'sample-project',
      name: 'Sample App',
      shortDescription: { value: 'Verified summary', status: 'confirmed' },
      problem: { value: 'Unverified problem', status: 'pending-verification' },
      technologyStack: [
        { value: 'React', status: 'confirmed' },
        { value: 'Redis', status: 'pending-verification' },
      ],
      majorFeatures: [
        { value: 'Auth flow', status: 'confirmed' },
        { value: 'Unverified feature', status: 'not-provided' },
      ],
      engineeringDecisions: [],
      technicalChallenges: [],
      screenshots: [
        { path: '/shots/home.png', alt: 'Home view', status: 'confirmed' },
        {
          path: '/shots/secret.png',
          alt: 'Internal admin',
          status: 'not-suitable',
        },
      ],
      verifiedOutcomes: [],
      metrics: [
        { label: 'Reported LOC', value: '14,500+', status: 'pending-verification' },
      ],
      projectStatus: 'production',
      featured: true,
      publishable: true,
    }

    const published = toPublicProjects([mixedProject])
    expect(published).toHaveLength(1)
    const item = published[0]
    expect(item?.problem).toBeNull()
    expect(item?.technologyStack).toEqual(['React'])
    expect(item?.majorFeatures).toEqual(['Auth flow'])
    expect(item?.metrics).toEqual([])
    expect(item?.screenshots).toEqual([
      { src: `${import.meta.env.BASE_URL}shots/home.png`, alt: 'Home view' },
    ])

    const mixedExperience: ExperienceSource = {
      id: 'exp-1',
      organization: 'Acme Corp',
      roleTitle: { value: 'Full Stack Developer', status: 'confirmed' },
      summary: { value: 'Built web apps.', status: 'confirmed' },
      engineeringResponsibilities: [
        { value: 'Built TypeScript APIs', status: 'confirmed' },
      ],
      secondaryOperationalContext: [
        { value: 'Meta Ads', status: 'not-suitable' },
      ],
      deliverables: [],
      achievements: [{ value: 'Fake 200% boost', status: 'pending-verification' }],
      technologies: [
        { value: 'TypeScript', status: 'confirmed' },
        { value: 'Rust', status: 'pending-verification' },
      ],
      publishable: true,
    }

    const pubExp = toPublicExperienceList([mixedExperience])
    expect(pubExp[0]?.secondaryOperationalContext).toEqual([])
    expect(pubExp[0]?.achievements).toEqual([])
    expect(pubExp[0]?.technologies).toEqual(['TypeScript'])
  })

  it('selects related projects excluding the current slug and prioritizing shared tech', () => {
    const makeProject = (
      slug: string,
      stack: readonly string[],
    ): ProjectCaseStudySource => ({
      id: slug,
      slug,
      name: slug,
      shortDescription: { value: `${slug} desc`, status: 'confirmed' },
      technologyStack: stack.map((value) => ({ value, status: 'confirmed' })),
      majorFeatures: [],
      engineeringDecisions: [],
      technicalChallenges: [],
      screenshots: [],
      verifiedOutcomes: [],
      metrics: [],
      projectStatus: 'production',
      featured: false,
      publishable: true,
    })

    const all = toPublicProjects([
      makeProject('alpha', ['React', 'TypeScript', 'Node.js']),
      makeProject('beta', ['Python']),
      makeProject('gamma', ['React', 'TypeScript']),
      makeProject('delta', ['TypeScript']),
    ])

    const related = getRelatedProjects(all, 'alpha', 2)
    expect(related.map((p) => p.slug)).toEqual(['gamma', 'delta'])
  })

  it('places featured flagship projects first and gates unverified categories', () => {
    const secondary: ProjectCaseStudySource = {
      id: 'sec',
      slug: 'secondary-app',
      name: 'Secondary App',
      category: { value: 'Frontend UI', status: 'confirmed' },
      shortDescription: { value: 'Secondary summary', status: 'confirmed' },
      technologyStack: [],
      majorFeatures: [],
      engineeringDecisions: [],
      technicalChallenges: [],
      screenshots: [],
      verifiedOutcomes: [],
      metrics: [],
      projectStatus: 'production',
      featured: false,
      publishable: true,
    }

    const flagship: ProjectCaseStudySource = {
      ...secondary,
      id: 'flag',
      slug: 'real-estate-flagship',
      name: 'Real-Estate Flagship',
      category: {
        value: 'Full-Stack Real-Estate Platform',
        status: 'pending-verification',
      },
      featured: true,
    }

    const published = toPublicProjects([secondary, flagship])
    expect(published.map((item) => item.id)).toEqual(['flag', 'sec'])
    expect(published[0]?.category).toBeNull()
    expect(published[1]?.category).toBe('Frontend UI')
  })

  it('sanitizes external URLs and hides private or NDA repository URLs', () => {
    expect(sanitizeExternalUrl('https://example.com/app')).toBe(
      'https://example.com/app',
    )
    expect(sanitizeExternalUrl('javascript:alert(1)')).toBeNull()
    expect(sanitizeExternalUrl('not-a-url')).toBeNull()
    expect(sanitizeExternalUrl('')).toBeNull()

    const restrictedProject: ProjectCaseStudySource = {
      id: 'private-re',
      slug: 'private-real-estate',
      name: 'Private Real Estate App',
      shortDescription: { value: 'Verified summary', status: 'confirmed' },
      technologyStack: [{ value: 'TypeScript', status: 'confirmed' }],
      majorFeatures: [],
      engineeringDecisions: [],
      technicalChallenges: [],
      screenshots: [],
      liveUrl: { value: 'javascript:alert(1)', status: 'confirmed' },
      repositoryUrl: {
        value: 'https://github.com/Sumit-Sha-DEV/private-repo',
        status: 'confirmed',
      },
      repositoryVisibility: { value: 'private', status: 'confirmed' },
      verifiedOutcomes: [],
      metrics: [],
      projectStatus: 'production',
      featured: true,
      publishable: true,
    }

    const published = toPublicProjects([restrictedProject])
    expect(published[0]?.liveUrl).toBeNull()
    expect(published[0]?.repositoryUrl).toBeNull()
    expect(published[0]?.repositoryVisibility).toBe('private')
  })

  it('resolves public asset URLs and SEO config cleanly for GitHub Pages', () => {
    expect(resolvePublicAsset('/favicon.svg')).toBe(
      `${import.meta.env.BASE_URL}favicon.svg`,
    )
    const seo = toPublicSeoConfig(seoConfig)
    expect(seo.canonicalUrl).toBe('https://sumit-sha-dev.github.io/portfolio-v2/')
    expect(seo.openGraph.imageUrl).toBeNull()
  })
})
