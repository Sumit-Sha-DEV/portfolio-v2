import type {
  ContactSource,
  EducationSource,
  ExperienceSource,
  ProfileSource,
  ProjectCaseStudySource,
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
    .map((entry) => ({
      id: entry.id,
      slug: entry.slug,
      name: entry.name,
      shortDescription: entry.shortDescription.value,
      problem: pickConfirmed(entry.problem),
      targetUsers: pickConfirmed(entry.targetUsers),
      solution: pickConfirmed(entry.solution),
      role: pickConfirmed(entry.role),
      timeline: pickConfirmed(entry.timeline),
      technologyStack: pickConfirmedList(entry.technologyStack),
      architecture: pickConfirmed(entry.architecture),
      majorFeatures: pickConfirmedList(entry.majorFeatures),
      engineeringDecisions: pickConfirmedList(entry.engineeringDecisions),
      technicalChallenges: pickConfirmedList(entry.technicalChallenges),
      screenshots: entry.screenshots
        .filter((shot) => shot.status === 'confirmed')
        .map((shot) => ({
          src: resolvePublicAsset(shot.path),
          alt: shot.alt,
          ...(shot.caption !== undefined ? { caption: shot.caption } : {}),
        })),
      liveUrl: pickConfirmed(entry.liveUrl),
      repositoryUrl: pickConfirmed(entry.repositoryUrl),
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
    }))
}

export function toPublicSocialProfiles(
  profiles: readonly SocialProfileSource[],
): readonly PublicSocialProfile[] {
  return profiles
    .filter((profile) => profile.status === 'confirmed')
    .map((profile) => ({
      id: profile.id,
      label: profile.label,
      url: profile.url,
      ...(profile.handle !== undefined ? { handle: profile.handle } : {}),
    }))
}

export function toPublicContact(source: ContactSource): PublicContact {
  return {
    email: pickConfirmed(source.email),
    resumeUrl: pickConfirmed(source.resumeUrl),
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
