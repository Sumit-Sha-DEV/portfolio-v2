import { GraduationCap } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Reveal } from '@/components/ui/Reveal'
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

      <Reveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 rounded-lg border border-border bg-elevated p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h3 className="text-base font-semibold text-ink-primary">
              Full-Stack Engineering Focus
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {profile.summary ??
                'Software developer focused on full-stack web application delivery across React, Next.js, TypeScript, and Node.js, alongside real-estate business systems and operational automation.'}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-border pt-5 sm:grid-cols-2">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                  Application Delivery
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  Modular TypeScript frontends, role-based dashboards, REST API
                  integration, and schema-validated form workflows.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                  Business &amp; Automation Systems
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  Real-estate domain software, CRM workflows, and Google Apps
                  Script automation supporting day-to-day operations.
                </p>
              </div>
            </div>

            {profile.targetRoles.length > 0 ? (
              <div className="mt-5 border-t border-border pt-4">
                <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Target Remote Roles
                </p>
                <ul
                  aria-label="Target remote engineering roles"
                  className="flex flex-wrap gap-1.5"
                >
                  {profile.targetRoles.map((role) => (
                    <li key={role}>
                      <Badge>{role}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="min-w-0 rounded-lg border border-border bg-elevated p-6 shadow-xs sm:p-8 lg:col-span-5">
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
      </Reveal>
    </Section>
  )
}
