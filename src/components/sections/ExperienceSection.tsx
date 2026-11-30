import { Briefcase } from 'lucide-react'
import { ExperienceItem } from '@/components/sections/ExperienceItem'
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
        description="Verified professional software engineering roles, deliverables, and production responsibilities."
      />

      {experience.length > 0 ? (
        <div className="rounded-lg border border-border bg-elevated p-6 sm:p-8">
          {experience.map((item) => (
            <ExperienceItem key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-elevated p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <Briefcase
              className="mt-0.5 size-5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <h3 className="text-base font-semibold text-ink-primary">
                Employment Record Pending Verification
              </h3>
              <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary">
                Confirmed role titles, employment dates, and technical
                deliverables are awaiting verification before public display so
                all published career details remain accurate.
              </p>
            </div>
          </div>
        </div>
      )}
    </Section>
  )
}
