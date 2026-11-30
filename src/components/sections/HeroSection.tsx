import { ArrowDown, ArrowUpRight, FileText, Mail } from 'lucide-react'
import { ActionLink } from '@/components/ui/ActionLink'
import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/ui/Container'
import type { PublicProfile } from '@/types/portfolio'

export interface HeroSectionProps {
  readonly profile: PublicProfile
  readonly coreTechnologies: readonly string[]
  readonly githubUrl: string | null
  readonly resumeUrl: string | null
}

export function HeroSection({
  profile,
  coreTechnologies,
  githubUrl,
  resumeUrl,
}: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border bg-canvas py-16 md:py-24"
    >
      <Container>
        <div className="max-w-3xl">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
              {profile.secondaryPositioning}
            </p>
            {profile.availability ? (
              <Badge variant="status">{profile.availability}</Badge>
            ) : null}
          </div>

          {profile.displayName ? (
            <p className="mb-2 text-base font-medium text-ink-secondary">
              {profile.displayName}
            </p>
          ) : null}

          <h1
            id="hero-heading"
            className="text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
          >
            {profile.primaryTitle}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {profile.summary ??
              'Building maintainable, production-oriented web applications across React, Next.js, TypeScript, and Node.js—connecting clean frontend architecture with reliable backend APIs and data workflows.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ActionLink href="#projects" variant="primary">
              <span>View Projects</span>
              <ArrowDown className="size-4" aria-hidden="true" />
            </ActionLink>

            {resumeUrl ? (
              <ActionLink href={resumeUrl} variant="secondary" external>
                <FileText className="size-4" aria-hidden="true" />
                <span>Resume</span>
              </ActionLink>
            ) : null}

            {githubUrl ? (
              <ActionLink href={githubUrl} variant="secondary" external>
                <span>GitHub</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ActionLink>
            ) : null}

            <ActionLink href="#contact" variant="ghost">
              <Mail className="size-4" aria-hidden="true" />
              <span>Contact</span>
            </ActionLink>
          </div>

          {coreTechnologies.length > 0 ? (
            <div className="mt-10 border-t border-border pt-6">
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
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  )
}
