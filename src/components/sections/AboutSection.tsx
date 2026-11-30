import { GraduationCap } from 'lucide-react'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { PublicEducation, PublicProfile } from '@/types/portfolio'

export interface AboutSectionProps {
  readonly profile: PublicProfile
  readonly education: readonly PublicEducation[]
}

export function AboutSection({ profile, education }: AboutSectionProps) {
  return (
    <Section id="about" labelledBy="about-heading" tone="canvas">
      <SectionHeader
        headingId="about-heading"
        eyebrow="Background"
        title="About & Education"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-lg border border-border bg-elevated p-6 sm:p-8 lg:col-span-7">
          <h3 className="text-base font-semibold text-ink-primary">
            Engineering Focus
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Focused on full-stack web application development with{' '}
            <span className="font-medium text-ink-primary">
              {profile.secondaryPositioning}
            </span>
            , emphasizing strict TypeScript modeling, maintainable component
            boundaries, and practical API and database integration.
          </p>
          {profile.targetRoles.length > 0 ? (
            <div className="mt-5 border-t border-border pt-4">
              <p className="mb-2 font-mono text-xs uppercase tracking-wider text-ink-muted">
                Target Remote Roles
              </p>
              <p className="text-sm text-ink-secondary">
                {profile.targetRoles.join(' · ')}
              </p>
            </div>
          ) : null}
        </div>

        <div className="rounded-lg border border-border bg-elevated p-6 sm:p-8 lg:col-span-5">
          <div className="flex items-center gap-2 text-ink-primary">
            <GraduationCap className="size-5 text-accent" aria-hidden="true" />
            <h3 className="text-base font-semibold">Education</h3>
          </div>

          {education.length > 0 ? (
            <ul className="mt-4 space-y-4">
              {education.map((entry) => {
                const periodText = entry.period
                  ? `${entry.period.start}${entry.period.end ? ` — ${entry.period.end}` : ''}`
                  : null

                return (
                  <li
                    key={entry.id}
                    className="border-t border-border pt-4 first:border-t-0 first:pt-0"
                  >
                    <p className="font-medium text-ink-primary">
                      {entry.degree}
                    </p>
                    {entry.institution ? (
                      <p className="mt-1 text-sm text-ink-secondary">
                        {entry.institution}
                      </p>
                    ) : null}
                    {periodText ? (
                      <p className="mt-1 font-mono text-xs text-ink-muted">
                        {periodText}
                      </p>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-ink-muted">
              Education details pending confirmation.
            </p>
          )}
        </div>
      </div>
    </Section>
  )
}
