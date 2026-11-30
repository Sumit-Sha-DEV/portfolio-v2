import { Badge } from '@/components/ui/Badge'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { PublicSkillGroup } from '@/types/portfolio'

export interface SkillsSectionProps {
  readonly skillGroups: readonly PublicSkillGroup[]
}

export function SkillsSection({ skillGroups }: SkillsSectionProps) {
  if (skillGroups.length === 0) {
    return null
  }

  return (
    <Section id="skills" labelledBy="skills-heading" tone="surface">
      <SectionHeader
        headingId="skills-heading"
        eyebrow="Technical Stack"
        title="Skills & Tooling"
        description="Core engineering technologies grouped by domain, prioritizing frontend, backend API, and persistence tools used in web application delivery."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <section
            key={group.id}
            aria-labelledby={`skill-group-${group.id}`}
            className="flex flex-col rounded-lg border border-border bg-elevated p-6"
          >
            <h3
              id={`skill-group-${group.id}`}
              className="text-base font-semibold text-ink-primary"
            >
              {group.label}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              {group.description}
            </p>

            <ul
              aria-label={`${group.label} technologies`}
              className="mt-5 flex flex-wrap gap-2"
            >
              {group.items.map((item) => (
                <li key={item.name}>
                  <Badge variant={item.tier === 'core' ? 'core' : 'default'}>
                    {item.name}
                  </Badge>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  )
}
