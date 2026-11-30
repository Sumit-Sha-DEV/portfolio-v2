import { ProjectGallery } from '@/components/projects/ProjectGallery'
import { Container } from '@/components/ui/Container'
import type { PublicProjectCaseStudy } from '@/types/portfolio'

export interface ProjectEngineeringDetailsProps {
  readonly project: PublicProjectCaseStudy
}

export function ProjectEngineeringDetails({
  project,
}: ProjectEngineeringDetailsProps) {
  const hasScreenshots = project.screenshots.length > 0
  const hasDecisions = project.engineeringDecisions.length > 0
  const hasChallenges = project.technicalChallenges.length > 0

  if (!hasScreenshots && !hasDecisions && !hasChallenges) {
    return null
  }

  return (
    <section
      aria-labelledby="case-study-engineering-heading"
      className="border-b border-border bg-surface py-12 md:py-16"
    >
      <Container>
        <div className="max-w-4xl space-y-12">
          <h2 id="case-study-engineering-heading" className="sr-only">
            Visual Walkthrough, Engineering Decisions &amp; Challenges
          </h2>

          {hasScreenshots ? (
            <div className="space-y-5">
              <h3 className="text-xl font-semibold tracking-tight text-ink-primary sm:text-2xl">
                Visual Walkthrough
              </h3>
              <ProjectGallery
                key={project.slug}
                projectName={project.name}
                screenshots={project.screenshots}
              />
            </div>
          ) : null}

          {hasDecisions ? (
            <div className="space-y-5">
              <h3 className="text-xl font-semibold tracking-tight text-ink-primary sm:text-2xl">
                Key Engineering Decisions
              </h3>
              <div className="space-y-4">
                {project.engineeringDecisions.map((item) => (
                  <div
                    key={item.decision}
                    className="rounded-lg border border-border bg-elevated p-6"
                  >
                    <h4 className="text-base font-semibold text-ink-primary">
                      {item.decision}
                    </h4>
                    {item.context ? (
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        <span className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                          Context:{' '}
                        </span>
                        {item.context}
                      </p>
                    ) : null}
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      <span className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                        Rationale:{' '}
                      </span>
                      {item.rationale}
                    </p>
                    {item.tradeoff ? (
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        <span className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                          Tradeoff:{' '}
                        </span>
                        {item.tradeoff}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {hasChallenges ? (
            <div className="space-y-5">
              <h3 className="text-xl font-semibold tracking-tight text-ink-primary sm:text-2xl">
                Technical Challenges &amp; Solutions
              </h3>
              <div className="space-y-4">
                {project.technicalChallenges.map((item) => (
                  <div
                    key={item.challenge}
                    className="rounded-lg border border-border bg-elevated p-6"
                  >
                    <h4 className="text-base font-semibold text-ink-primary">
                      {item.challenge}
                    </h4>
                    {item.approach ? (
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        <span className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                          Approach:{' '}
                        </span>
                        {item.approach}
                      </p>
                    ) : null}
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      <span className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                        Solution:{' '}
                      </span>
                      {item.solution}
                    </p>
                    {item.outcome ? (
                      <p className="mt-2 text-sm leading-relaxed text-ink-primary">
                        <span className="font-mono text-xs font-medium uppercase tracking-wider text-success">
                          Outcome:{' '}
                        </span>
                        {item.outcome}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  )
}
