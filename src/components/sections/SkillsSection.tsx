import { Badge } from '@/components/ui/Badge'
import { Reveal } from '@/components/ui/Reveal'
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
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeader
          headingId="skills-heading"
          eyebrow="Technical Stack"
          title="Skills & Tooling"
          description="Engineering technologies grouped by domain, prioritizing frontend, backend API, and persistence tools used in web application delivery."
        />

        <div
          aria-label="Skill tier legend"
          className="mb-10 flex flex-wrap items-center gap-3 text-xs text-ink-muted md:mb-12"
        >
          <span className="inline-flex items-center gap-1.5">
            <Badge variant="core">Core</Badge>
            <span>Primary stack</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Badge variant="default">Ecosystem</Badge>
            <span>Supporting tools</span>
          </span>
        </div>
      </div>

      <Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`skill-group-${group.id}`}
              className="flex min-w-0 flex-col rounded-lg border border-border bg-elevated p-6 shadow-xs transition-colors duration-150 hover:border-border-strong"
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
      </Reveal>
    </Section>
  )
}
