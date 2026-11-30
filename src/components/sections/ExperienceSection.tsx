import { ArrowRight, Briefcase, Check } from 'lucide-react'
import { ExperienceItem } from '@/components/sections/ExperienceItem'
import { ActionLink } from '@/components/ui/ActionLink'
import { Badge } from '@/components/ui/Badge'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { PublicExperience } from '@/types/portfolio'

export interface ExperienceSectionProps {
  readonly experience: readonly PublicExperience[]
  readonly flagshipProjectSlug?: string | null
}

const CONFIRMED_DOMAIN_WORK = [
  'Website management and full-stack web application development',
  'Real-estate business technology and CRM workflows',
  'Google Apps Script automation for internal operations',
] as const

export function ExperienceSection({
  experience,
  flagshipProjectSlug,
}: ExperienceSectionProps) {
  return (
    <Section id="experience" labelledBy="experience-heading" tone="canvas">
      <SectionHeader
        headingId="experience-heading"
        eyebrow="Work History"
        title="Experience"
        description="Professional engineering background, application delivery, and production responsibilities."
      />

      <Reveal>
        {experience.length > 0 ? (
          <div className="rounded-lg border border-border bg-elevated p-6 shadow-xs sm:p-8">
            <div className="border-l border-border">
              {experience.map((item) => (
                <ExperienceItem key={item.id} item={item} />
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-lg border border-border bg-elevated p-6 shadow-xs sm:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
              <div className="min-w-0 md:col-span-4">
                <div className="flex items-start gap-2.5">
                  <Briefcase
                    className="mt-0.5 size-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-ink-primary">
                      Applied Web &amp; Business Systems
                    </h3>
                    <p className="mt-1 font-mono text-xs text-ink-muted">
                      Build Wealth Realtors Context
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                  Formal role title and employment dates remain omitted here
                  until verified; confirmed engineering deliverables are
                  documented directly in project work.
                </p>
              </div>

              <div className="min-w-0 space-y-4 md:col-span-8">
                <ul
                  aria-label="Confirmed engineering work areas"
                  className="space-y-2"
                >
                  {CONFIRMED_DOMAIN_WORK.map((entry) => (
                    <li
                      key={entry}
                      className="flex items-start gap-2 text-sm leading-relaxed text-ink-secondary"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Badge variant="core">Next.js / React</Badge>
                  <Badge variant="core">TypeScript</Badge>
                  <Badge variant="core">Node.js / Express</Badge>
                  <Badge>Google Apps Script</Badge>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
                  {flagshipProjectSlug ? (
                    <ActionLink
                      href={`#/projects/${encodeURIComponent(flagshipProjectSlug)}`}
                      variant="secondary"
                    >
                      <span>View Production Case Study</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </ActionLink>
                  ) : null}
                  <ActionLink href="#contact" variant="ghost">
                    <span>Request Role Details</span>
                  </ActionLink>
                </div>
              </div>
            </div>
          </div>
        )}
      </Reveal>
    </Section>
  )
}
