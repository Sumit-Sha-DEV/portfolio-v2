import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/ui/Container'
import type { PublicProjectCaseStudy } from '@/types/portfolio'

export interface ProjectOverviewSectionProps {
  readonly project: PublicProjectCaseStudy
}

export function ProjectOverviewSection({
  project,
}: ProjectOverviewSectionProps) {
  const overviewBlocks = [
    project.problem ? { label: 'Problem', content: project.problem } : null,
    project.targetUsers
      ? { label: 'Target Users', content: project.targetUsers }
      : null,
    project.solution ? { label: 'Solution', content: project.solution } : null,
    project.role ? { label: 'My Role', content: project.role } : null,
  ].filter(
    (block): block is { readonly label: string; readonly content: string } =>
      block !== null,
  )

  if (
    !project.overview &&
    overviewBlocks.length === 0 &&
    project.technologyStack.length === 0
  ) {
    return null
  }

  return (
    <section
      aria-labelledby="case-study-overview-heading"
      className="border-b border-border bg-surface py-12 md:py-16"
    >
      <Container>
        <div className="max-w-4xl space-y-8">
          <h2
            id="case-study-overview-heading"
            className="text-xl font-semibold tracking-tight text-ink-primary sm:text-2xl"
          >
            Overview &amp; Context
          </h2>

          {project.overview ? (
            <p className="max-w-3xl text-base leading-relaxed text-ink-secondary">
              {project.overview}
            </p>
          ) : null}

          {overviewBlocks.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {overviewBlocks.map((block) => (
                <div
                  key={block.label}
                  className="rounded-lg border border-border bg-elevated p-6"
                >
                  <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                    {block.label}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {block.content}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          {project.technologyStack.length > 0 ? (
            <div className="rounded-lg border border-border bg-elevated p-6">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                Verified Technologies
              </h3>
              <ul
                aria-label="Project technologies"
                className="mt-3 flex flex-wrap gap-2"
              >
                {project.technologyStack.map((tech) => (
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
