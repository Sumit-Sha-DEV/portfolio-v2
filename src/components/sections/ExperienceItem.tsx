import { Badge } from '@/components/ui/Badge'
import type { PublicExperience } from '@/types/portfolio'

export interface ExperienceItemProps {
  readonly item: PublicExperience
}

export function ExperienceItem({ item }: ExperienceItemProps) {
  const periodLabel = item.period
    ? `${item.period.start} — ${item.period.end ?? 'Present'}`
    : null

  return (
    <article className="relative grid grid-cols-1 gap-4 border-t border-border py-8 pl-6 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-12 md:gap-8 md:pl-8">
      <span
        aria-hidden="true"
        className="absolute top-1.5 left-[-5px] size-2.5 rounded-full border-2 border-accent bg-elevated first:top-1.5"
      />
      <div className="min-w-0 md:col-span-4">
        <h3 className="text-lg font-semibold tracking-tight text-ink-primary">
          {item.organization}
        </h3>
        {item.roleTitle ? (
          <p className="mt-1 text-sm font-medium text-ink-secondary">
            {item.roleTitle}
          </p>
        ) : null}
        {periodLabel ? (
          <p className="mt-2 font-mono text-xs text-ink-muted">{periodLabel}</p>
        ) : null}
        {item.employmentType || item.location ? (
          <p className="mt-1 text-xs text-ink-muted">
            {[item.employmentType, item.location].filter(Boolean).join(' · ')}
          </p>
        ) : null}
      </div>

      <div className="min-w-0 space-y-4 md:col-span-8">
        {item.summary ? (
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {item.summary}
          </p>
        ) : null}

        {item.engineeringResponsibilities.length > 0 ? (
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-secondary">
            {item.engineeringResponsibilities.map((responsibility) => (
              <li key={responsibility}>{responsibility}</li>
            ))}
          </ul>
        ) : null}

        {item.deliverables.length > 0 ? (
          <div>
            <p className="mb-1.5 font-mono text-xs uppercase tracking-wider text-ink-muted">
              Verified Deliverables
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-secondary">
              {item.deliverables.map((deliverable) => (
                <li key={deliverable}>{deliverable}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {item.achievements.length > 0 ? (
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-secondary">
            {item.achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        ) : null}

        {item.technologies.length > 0 ? (
          <ul
            aria-label={`${item.organization} technologies`}
            className="flex flex-wrap gap-1.5 pt-1"
          >
            {item.technologies.map((tech) => (
              <li key={tech}>
                <Badge>{tech}</Badge>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  )
}
