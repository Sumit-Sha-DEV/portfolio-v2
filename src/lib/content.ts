import type {
  ContactSource,
  EducationSource,
  ExperienceSource,
  ProfileSource,
  ProjectCaseStudySource,
  ProjectStatus,
  PublicContact,
  PublicEducation,
  PublicExperience,
  PublicProfile,
  PublicProjectCaseStudy,
  PublicSeoConfig,
  PublicSkillGroup,
  PublicSocialProfile,
  SeoConfig,
  SkillGroup,
  SocialProfileSource,
  Verifiable,
} from '@/types/portfolio'

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  production: 'Production',
  'in-development': 'In Development',
  internal: 'Internal System',
  archived: 'Archived',
  'evaluation-candidate': 'Candidate',
}

/**
 * Resolves a file located under `public/` against Vite's configured `BASE_URL`
 * so assets work under GitHub Pages subpath hosting (e.g. `/portfolio-v2/`).
 */
export function resolvePublicAsset(relativePath: string): string {
  const normalizedBase = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`
  const normalizedPath = relativePath.replace(/^\/+/, '')
  return `${normalizedBase}${normalizedPath}`
}

export function sanitizeExternalUrl(rawUrl: string | null): string | null {
  if (!rawUrl) {
    return null
  }
  const trimmed = rawUrl.trim()
  if (!trimmed) {
    return null
  }
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
      ? parsed.toString()
      : null
  } catch {
    return null
  }
}

export function isConfirmed<T>(field: Verifiable<T> | undefined): field is Verifiable<T> {
  return field !== undefined && field.status === 'confirmed'
}

export function pickConfirmed<T>(field: Verifiable<T> | undefined): T | null {
  return isConfirmed(field) ? field.value : null
}

export function pickConfirmedList<T>(items: readonly Verifiable<T>[]): readonly T[] {
  return items.filter((item) => item.status === 'confirmed').map((item) => item.value)
}

export function toPublicProfile(source: ProfileSource): PublicProfile {
  return {
    displayName: pickConfirmed(source.displayName),
    primaryTitle: source.primaryTitle,
    secondaryPositioning: source.secondaryPositioning,
    targetRoles: source.targetRoles,
    summary: pickConfirmed(source.summary),
    location: pickConfirmed(source.location),
    availability: pickConfirmed(source.availability),
  }
}

export function toPublicSkillGroups(
  groups: readonly SkillGroup[],
  options: { readonly homepageOnly?: boolean } = {},
): readonly PublicSkillGroup[] {
  const { homepageOnly = false } = options

  return groups
    .map((group) => ({
      id: group.id,
      label: group.label,
      description: group.description,
      items: group.items
        .filter(
          (item) =>
            item.status === 'confirmed' && (!homepageOnly || item.homepageVisible),
        )
        .map((item) => ({
          name: item.name,
          tier: item.tier,
        })),
    }))
    .filter((group) => group.items.length > 0)
}

export function toPublicExperienceList(
  entries: readonly ExperienceSource[],
): readonly PublicExperience[] {
  return entries
    .filter((entry) => entry.publishable)
    .map((entry) => ({
      id: entry.id,
      organization: entry.organization,
      roleTitle: pickConfirmed(entry.roleTitle),
      employmentType: pickConfirmed(entry.employmentType),
      period: pickConfirmed(entry.period),
      location: pickConfirmed(entry.location),
      summary: pickConfirmed(entry.summary),
      engineeringResponsibilities: pickConfirmedList(entry.engineeringResponsibilities),
      secondaryOperationalContext: pickConfirmedList(entry.secondaryOperationalContext),
      deliverables: pickConfirmedList(entry.deliverables),
      achievements: pickConfirmedList(entry.achievements),
      technologies: pickConfirmedList(entry.technologies),
    }))
}

export function toPublicEducationList(
  entries: readonly EducationSource[],
): readonly PublicEducation[] {
  return entries
    .filter((entry) => entry.status === 'confirmed')
    .map((entry) => ({
      id: entry.id,
      degree: entry.degree,
      institution: pickConfirmed(entry.institution),
      period: pickConfirmed(entry.period),
    }))
}

export function toPublicProjects(
  entries: readonly ProjectCaseStudySource[],
): readonly PublicProjectCaseStudy[] {
  return entries
    .filter((entry) => entry.publishable && entry.shortDescription.status === 'confirmed')
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .map((entry) => {
      const visibility = pickConfirmed(entry.repositoryVisibility)
      const isRestrictedRepo = visibility === 'private' || visibility === 'nda'

      return {
        id: entry.id,
        slug: entry.slug,
        name: entry.name,
        category: pickConfirmed(entry.category),
        shortDescription: entry.shortDescription.value,
        overview: pickConfirmed(entry.overview),
        problem: pickConfirmed(entry.problem),
        targetUsers: pickConfirmed(entry.targetUsers),
        solution: pickConfirmed(entry.solution),
        role: pickConfirmed(entry.role),
        timeline: pickConfirmed(entry.timeline),
        technologyStack: pickConfirmedList(entry.technologyStack),
        architecture: pickConfirmed(entry.architecture),
        architectureLayers: entry.architectureLayers
          ? pickConfirmedList(entry.architectureLayers)
          : [],
        majorFeatures: pickConfirmedList(entry.majorFeatures),
        engineeringDecisions: pickConfirmedList(entry.engineeringDecisions),
        technicalChallenges: pickConfirmedList(entry.technicalChallenges),
        screenshots: entry.screenshots
          .filter((shot) => shot.status === 'confirmed' && shot.path.trim().length > 0)
          .map((shot) => ({
            src: resolvePublicAsset(shot.path),
            alt: shot.alt,
            ...(shot.caption !== undefined ? { caption: shot.caption } : {}),
          })),
        liveUrl: sanitizeExternalUrl(pickConfirmed(entry.liveUrl)),
        repositoryUrl: isRestrictedRepo
          ? null
          : sanitizeExternalUrl(pickConfirmed(entry.repositoryUrl)),
        repositoryVisibility: visibility,
        repositoryDisclosure: pickConfirmed(entry.repositoryDisclosure),
        verifiedOutcomes: pickConfirmedList(entry.verifiedOutcomes),
        metrics: entry.metrics
          .filter((metric) => metric.status === 'confirmed')
          .map((metric) => ({
            label: metric.label,
            value: metric.value,
          })),
        disclosureLimitations: pickConfirmed(entry.disclosureLimitations),
        projectStatus: entry.projectStatus,
        featured: entry.featured,
      }
    })
}

export function toPublicSocialProfiles(
  profiles: readonly SocialProfileSource[],
): readonly PublicSocialProfile[] {
  return profiles
    .filter((profile) => profile.status === 'confirmed')
    .map((profile) => {
      const safeUrl = sanitizeExternalUrl(profile.url)
      if (!safeUrl) {
        return null
      }
      return {
        id: profile.id,
        label: profile.label,
        url: safeUrl,
        ...(profile.handle !== undefined ? { handle: profile.handle } : {}),
      }
    })
    .filter((profile): profile is PublicSocialProfile => profile !== null)
}

export function resolveResumeHref(rawValue: string | null): string | null {
  if (!rawValue) {
    return null
  }
  const trimmed = rawValue.trim()
  if (!trimmed || trimmed.includes('..')) {
    return null
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return sanitizeExternalUrl(trimmed)
  }
  const normalized = trimmed.replace(/^\/+/, '')
  if (/^[a-zA-Z0-9/_.-]+\.pdf$/i.test(normalized)) {
    return resolvePublicAsset(normalized)
  }
  return null
}

export function toPublicContact(source: ContactSource): PublicContact {
  return {
    email: pickConfirmed(source.email),
    resumeUrl: resolveResumeHref(pickConfirmed(source.resumeUrl)),
    inquiryNote: source.inquiryNote,
  }
}

export function toPublicSeoConfig(config: SeoConfig): PublicSeoConfig {
  const origin = config.canonicalOrigin.replace(/\/+$/, '')
  const basePath = config.basePath.startsWith('/')
    ? config.basePath
    : `/${config.basePath}`
  const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`
  const confirmedImagePath = pickConfirmed(config.openGraph.imagePath)

  return {
    siteName: config.siteName,
    defaultTitle: config.defaultTitle,
    titleTemplate: config.titleTemplate,
    description: config.description,
    canonicalUrl: `${origin}${normalizedBase}`,
    openGraph: {
      type: config.openGraph.type,
      locale: config.openGraph.locale,
      imageUrl: confirmedImagePath
        ? `${origin}${normalizedBase}${confirmedImagePath.replace(/^\/+/, '')}`
        : null,
    },
    twitter: {
      card: config.twitter.card,
    },
  }
}

export function applyDocumentMetadata(
  title: string,
  description: string,
): void {
  document.title = title

  const metaSelectors: ReadonlyArray<readonly [string, string]> = [
    ['meta[name="description"]', description],
    ['meta[property="og:title"]', title],
    ['meta[property="og:description"]', description],
    ['meta[name="twitter:title"]', title],
    ['meta[name="twitter:description"]', description],
  ]

  for (const [selector, content] of metaSelectors) {
    const element = document.querySelector(selector)
    if (element) {
      element.setAttribute('content', content)
    }
  }
}

export function getRelatedProjects(
  projects: readonly PublicProjectCaseStudy[],
  currentSlug: string,
  limit = 2,
): readonly PublicProjectCaseStudy[] {
  const current = projects.find((project) => project.slug === currentSlug)
  const candidates = projects.filter((project) => project.slug !== currentSlug)

  if (!current || candidates.length <= 1) {
    return candidates.slice(0, limit)
  }

  const currentStack = new Set(
    current.technologyStack.map((tech) => tech.toLowerCase()),
  )

  return [...candidates]
    .sort((a, b) => {
      const aOverlap = a.technologyStack.filter((tech) =>
        currentStack.has(tech.toLowerCase()),
      ).length
      const bOverlap = b.technologyStack.filter((tech) =>
        currentStack.has(tech.toLowerCase()),
      ).length
      return bOverlap - aOverlap
    })
    .slice(0, limit)
}
