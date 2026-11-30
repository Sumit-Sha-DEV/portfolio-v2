/**
 * Verification state for factual portfolio data.
 * Only `'confirmed'` fields (within `'publishable: true'` records where applicable)
 * are exposed through public view-model selectors in `src/lib/content.ts`.
 */
export type VerificationStatus =
  | 'confirmed'
  | 'pending-verification'
  | 'not-provided'
  | 'not-suitable'

export interface Verifiable<T> {
  readonly value: T
  readonly status: VerificationStatus
}

export type LinkKind =
  | 'live'
  | 'repository'
  | 'case-study'
  | 'resume'
  | 'email'
  | 'github'
  | 'linkedin'
  | 'other'

export interface ExternalLink {
  readonly label: string
  readonly url: string
  readonly kind: LinkKind
  readonly external: boolean
}

export interface ProfileSource {
  readonly displayName: Verifiable<string>
  readonly primaryTitle: string
  readonly secondaryPositioning: string
  readonly targetRoles: readonly string[]
  readonly summary: Verifiable<string>
  readonly location?: Verifiable<string>
  readonly availability?: Verifiable<string>
}

export type SkillTier = 'core' | 'supporting' | 'operations-and-automation'

export interface SkillEntry {
  readonly name: string
  readonly tier: SkillTier
  readonly status: VerificationStatus
  readonly homepageVisible: boolean
}

export interface SkillGroup {
  readonly id: string
  readonly label: string
  readonly description: string
  readonly items: readonly SkillEntry[]
}

export interface DateRange {
  readonly start: string
  readonly end?: string
}

export interface ExperienceSource {
  readonly id: string
  readonly organization: string
  readonly roleTitle: Verifiable<string>
  readonly employmentType?: Verifiable<string>
  readonly period?: Verifiable<DateRange>
  readonly location?: Verifiable<string>
  readonly summary: Verifiable<string>
  readonly engineeringResponsibilities: readonly Verifiable<string>[]
  readonly secondaryOperationalContext: readonly Verifiable<string>[]
  readonly deliverables: readonly Verifiable<string>[]
  readonly achievements: readonly Verifiable<string>[]
  readonly technologies: readonly Verifiable<string>[]
  readonly publishable: boolean
}

export interface EducationSource {
  readonly id: string
  readonly degree: string
  readonly institution?: Verifiable<string>
  readonly period?: Verifiable<DateRange>
  readonly status: VerificationStatus
}

export type ProjectStatus =
  | 'production'
  | 'in-development'
  | 'internal'
  | 'archived'
  | 'evaluation-candidate'

export type RepositoryVisibility = 'public' | 'private' | 'nda'

export interface EngineeringDecision {
  readonly decision: string
  readonly context?: string
  readonly rationale: string
  readonly tradeoff?: string
}

export interface ChallengeResolution {
  readonly challenge: string
  readonly approach?: string
  readonly solution: string
  readonly outcome?: string
}

export interface ArchitectureLayer {
  readonly layer: string
  readonly summary: string
  readonly components?: readonly string[]
}

export interface ProjectScreenshot {
  readonly path: string
  readonly alt: string
  readonly caption?: string
  readonly status: VerificationStatus
}

export interface ProjectMetric {
  readonly label: string
  readonly value: string
  readonly status: VerificationStatus
}

export interface ProjectCaseStudySource {
  readonly id: string
  readonly slug: string
  readonly name: string
  readonly category?: Verifiable<string>
  readonly shortDescription: Verifiable<string>
  readonly overview?: Verifiable<string>
  readonly problem?: Verifiable<string>
  readonly targetUsers?: Verifiable<string>
  readonly solution?: Verifiable<string>
  readonly role?: Verifiable<string>
  readonly timeline?: Verifiable<string>
  readonly technologyStack: readonly Verifiable<string>[]
  readonly architecture?: Verifiable<string>
  readonly architectureLayers?: readonly Verifiable<ArchitectureLayer>[]
  readonly majorFeatures: readonly Verifiable<string>[]
  readonly engineeringDecisions: readonly Verifiable<EngineeringDecision>[]
  readonly technicalChallenges: readonly Verifiable<ChallengeResolution>[]
  readonly screenshots: readonly ProjectScreenshot[]
  readonly liveUrl?: Verifiable<string>
  readonly repositoryUrl?: Verifiable<string>
  readonly repositoryVisibility?: Verifiable<RepositoryVisibility>
  readonly repositoryDisclosure?: Verifiable<string>
  readonly verifiedOutcomes: readonly Verifiable<string>[]
  readonly metrics: readonly ProjectMetric[]
  readonly disclosureLimitations?: Verifiable<string>
  readonly projectStatus: ProjectStatus
  readonly featured: boolean
  readonly publishable: boolean
}

export type SocialPlatformId =
  | 'github'
  | 'linkedin'
  | 'instagram'
  | 'facebook'
  | 'other'

export interface SocialProfileSource {
  readonly id: SocialPlatformId
  readonly label: string
  readonly url: string
  readonly handle?: string
  readonly status: VerificationStatus
}

export interface ContactSource {
  readonly email?: Verifiable<string>
  readonly resumeUrl?: Verifiable<string>
  readonly inquiryNote: string
}

export interface SeoConfig {
  readonly siteName: string
  readonly defaultTitle: string
  readonly titleTemplate: string
  readonly description: string
  readonly canonicalOrigin: string
  readonly basePath: string
  readonly openGraph: {
    readonly type: 'website' | 'profile'
    readonly locale: string
    readonly imagePath?: Verifiable<string>
  }
  readonly twitter: {
    readonly card: 'summary' | 'summary_large_image'
  }
}

/* -------------------------------------------------------------------------- */
/* Public-facing sanitized view models (strip verification metadata)          */
/* -------------------------------------------------------------------------- */

export interface PublicProfile {
  readonly displayName: string | null
  readonly primaryTitle: string
  readonly secondaryPositioning: string
  readonly targetRoles: readonly string[]
  readonly summary: string | null
  readonly location: string | null
  readonly availability: string | null
}

export interface PublicSkillGroup {
  readonly id: string
  readonly label: string
  readonly description: string
  readonly items: readonly {
    readonly name: string
    readonly tier: SkillTier
  }[]
}

export interface PublicExperience {
  readonly id: string
  readonly organization: string
  readonly roleTitle: string | null
  readonly employmentType: string | null
  readonly period: DateRange | null
  readonly location: string | null
  readonly summary: string | null
  readonly engineeringResponsibilities: readonly string[]
  readonly secondaryOperationalContext: readonly string[]
  readonly deliverables: readonly string[]
  readonly achievements: readonly string[]
  readonly technologies: readonly string[]
}

export interface PublicEducation {
  readonly id: string
  readonly degree: string
  readonly institution: string | null
  readonly period: DateRange | null
}

export interface PublicProjectCaseStudy {
  readonly id: string
  readonly slug: string
  readonly name: string
  readonly category: string | null
  readonly shortDescription: string
  readonly overview: string | null
  readonly problem: string | null
  readonly targetUsers: string | null
  readonly solution: string | null
  readonly role: string | null
  readonly timeline: string | null
  readonly technologyStack: readonly string[]
  readonly architecture: string | null
  readonly architectureLayers: readonly ArchitectureLayer[]
  readonly majorFeatures: readonly string[]
  readonly engineeringDecisions: readonly EngineeringDecision[]
  readonly technicalChallenges: readonly ChallengeResolution[]
  readonly screenshots: readonly {
    readonly src: string
    readonly alt: string
    readonly caption?: string
  }[]
  readonly liveUrl: string | null
  readonly repositoryUrl: string | null
  readonly repositoryVisibility: RepositoryVisibility | null
  readonly repositoryDisclosure: string | null
  readonly verifiedOutcomes: readonly string[]
  readonly metrics: readonly {
    readonly label: string
    readonly value: string
  }[]
  readonly disclosureLimitations: string | null
  readonly projectStatus: ProjectStatus
  readonly featured: boolean
}

export interface PublicSocialProfile {
  readonly id: SocialPlatformId
  readonly label: string
  readonly url: string
  readonly handle?: string
}

export interface PublicContact {
  readonly email: string | null
  readonly resumeUrl: string | null
  readonly inquiryNote: string
}

export interface PublicSeoConfig {
  readonly siteName: string
  readonly defaultTitle: string
  readonly titleTemplate: string
  readonly description: string
  readonly canonicalUrl: string
  readonly openGraph: {
    readonly type: 'website' | 'profile'
    readonly locale: string
    readonly imageUrl: string | null
  }
  readonly twitter: {
    readonly card: 'summary' | 'summary_large_image'
  }
}
