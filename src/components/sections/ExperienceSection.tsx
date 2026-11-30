import { Briefcase } from 'lucide-react'
import { ExperienceItem } from '@/components/sections/ExperienceItem'
import { ActionLink } from '@/components/ui/ActionLink'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { PublicExperience } from '@/types/portfolio'

export interface ExperienceSectionProps {
  readonly experience: readonly PublicExperience[]
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <Section id="experience" labelledBy="experience-heading" tone="canvas">
      <SectionHeader
        headingId="experience-heading"
        eyebrow="Work History"
        title="Experience"
        description="Professional software engineering background, application delivery, and production responsibilities."
      />

      {experience.length > 0 ? (
        <div className="rounded-lg border border-border bg-elevated p-6 sm:p-8">
          {experience.map((item) => (
            <ExperienceItem key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-elevated p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-3">
              <Briefcase
                className="mt-0.5 size-5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-ink-primary">
                  Applied Web &amp; Business Systems Engineering
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary">
                  Hands-on experience across web application development,
                  real-estate business technology, CRM workflows, and process
                  automation. Verified role chronology and deliverable details
                  are shared directly upon inquiry and added once confirmed.
                </p>
              </div>
            </div>
            <ActionLink
              href="#contact"
              variant="secondary"
              className="shrink-0 self-start md:self-center"
            >
              <span>Request Resume</span>
            </ActionLink>
          </div>
        </div>
      )}
    </Section>
  )
}
