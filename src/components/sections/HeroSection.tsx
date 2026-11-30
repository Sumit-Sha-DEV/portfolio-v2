import { ArrowDown, ArrowRight, FileText, Mail } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { ActionLink } from '@/components/ui/ActionLink'
import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/ui/Container'
import { SocialLinks } from '@/components/ui/SocialLinks'
import type {
  PublicEducation,
  PublicProfile,
  PublicProjectCaseStudy,
  PublicSocialProfile,
} from '@/types/portfolio'

export interface HeroSectionProps {
  readonly profile: PublicProfile
  readonly coreTechnologies: readonly string[]
  readonly socialProfiles: readonly PublicSocialProfile[]
  readonly resumeUrl: string | null
  readonly education: readonly PublicEducation[]
  readonly flagshipProject: PublicProjectCaseStudy | null
}

const CONTAINER_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
}

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

export function HeroSection({
  profile,
  coreTechnologies,
  socialProfiles,
  resumeUrl,
  education,
  flagshipProject,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const primaryEducation = education[0] ?? null

  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-architectural-grid border-b border-border bg-canvas py-16 md:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <m.div
            variants={CONTAINER_VARIANTS}
            initial={prefersReducedMotion ? false : 'hidden'}
            animate="visible"
            className="min-w-0 lg:col-span-8"
          >
            <m.div
              variants={ITEM_VARIANTS}
              className="mb-4 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex max-w-full items-center rounded border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-accent">
                {profile.secondaryPositioning}
              </span>
              {profile.availability ? (
                <Badge variant="status">{profile.availability}</Badge>
              ) : null}
            </m.div>

            {profile.displayName ? (
              <m.p
                variants={ITEM_VARIANTS}
                className="mb-2 text-base font-medium text-ink-secondary"
              >
                {profile.displayName}
              </m.p>
            ) : null}

            <m.h1
              id="hero-heading"
              variants={ITEM_VARIANTS}
              className="text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              {profile.primaryTitle}
            </m.h1>

            <m.p
              variants={ITEM_VARIANTS}
              className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg"
            >
              {profile.summary ??
                'Full Stack Developer focused on React, Next.js, TypeScript, and Node.js—building production web applications, REST APIs, and business workflow systems.'}
            </m.p>

            <m.div
              variants={ITEM_VARIANTS}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <ActionLink href="#projects" variant="primary">
                <span>View Projects</span>
                <ArrowDown className="size-4" aria-hidden="true" />
              </ActionLink>

              <ActionLink href="#contact" variant="secondary">
                <Mail className="size-4" aria-hidden="true" />
                <span>Contact Me</span>
              </ActionLink>

              {resumeUrl ? (
                <ActionLink
                  href={resumeUrl}
                  variant="secondary"
                  external
                  ariaLabel="Open resume PDF in a new tab"
                >
                  <FileText className="size-4" aria-hidden="true" />
                  <span>Resume</span>
                </ActionLink>
              ) : null}
            </m.div>

            {socialProfiles.length > 0 ? (
              <m.div variants={ITEM_VARIANTS} className="mt-5">
                <SocialLinks profiles={socialProfiles} variant="inline" />
              </m.div>
            ) : null}

            {coreTechnologies.length > 0 ? (
              <m.div
                variants={ITEM_VARIANTS}
                className="mt-10 border-t border-border pt-6"
              >
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Core Engineering Stack
                </p>
                <ul
                  aria-label="Core technologies"
                  className="flex flex-wrap gap-2"
                >
                  {coreTechnologies.map((tech) => (
                    <li key={tech}>
                      <Badge variant="core">{tech}</Badge>
                    </li>
                  ))}
                </ul>
              </m.div>
            ) : null}
          </m.div>

          <m.aside
            aria-label="Engineering overview"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 rounded-lg border border-border bg-elevated p-6 shadow-xs lg:col-span-4"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
              Profile Snapshot
            </p>

            <dl className="mt-4 space-y-4 text-sm">
              <div className="border-b border-border pb-3">
                <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Primary Focus
                </dt>
                <dd className="mt-1 font-medium text-ink-primary">
                  Full-Stack Web Applications &amp; APIs
                </dd>
              </div>

              <div className="border-b border-border pb-3">
                <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Target Roles
                </dt>
                <dd className="mt-1 text-ink-secondary">
                  Remote Full Stack · React · Next.js · TypeScript
                </dd>
              </div>

              {primaryEducation ? (
                <div className="border-b border-border pb-3 last:border-b-0 last:pb-0">
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Education
                  </dt>
                  <dd className="mt-1 font-medium text-ink-primary">
                    {primaryEducation.degree}
                  </dd>
                  {primaryEducation.institution ? (
                    <dd className="mt-0.5 text-xs text-ink-secondary">
                      {primaryEducation.institution}
                    </dd>
                  ) : null}
                </div>
              ) : null}

              {profile.location ? (
                <div className="border-b border-border pb-3 last:border-b-0 last:pb-0">
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Location
                  </dt>
                  <dd className="mt-1 text-ink-secondary">{profile.location}</dd>
                </div>
              ) : null}

              {flagshipProject ? (
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Featured Work
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={`#/projects/${encodeURIComponent(flagshipProject.slug)}`}
                      className="inline-flex items-center gap-1.5 font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
                    >
                      <span>{flagshipProject.name}</span>
                      <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
          </m.aside>
        </div>
      </Container>
    </section>
  )
}
