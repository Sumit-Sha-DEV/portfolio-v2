import { Check, Layers } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/ui/Container'
import type { PublicProjectCaseStudy } from '@/types/portfolio'

export interface ProjectArchitectureSectionProps {
  readonly project: PublicProjectCaseStudy
}

export function ProjectArchitectureSection({
  project,
}: ProjectArchitectureSectionProps) {
  const hasArchitecture =
    Boolean(project.architecture) || project.architectureLayers.length > 0
  const hasFeatures = project.majorFeatures.length > 0

  if (!hasArchitecture && !hasFeatures) {
    return null
  }

  return (
    <section
      aria-labelledby="case-study-architecture-heading"
      className="border-b border-border bg-canvas py-12 md:py-16"
    >
      <Container>
        <div className="max-w-4xl space-y-10">
          {hasArchitecture ? (
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <Layers className="size-5 text-accent" aria-hidden="true" />
                <h2
                  id="case-study-architecture-heading"
                  className="text-xl font-semibold tracking-tight text-ink-primary sm:text-2xl"
                >
                  System Architecture
                </h2>
              </div>

              {project.architecture ? (
                <p className="max-w-3xl text-base leading-relaxed text-ink-secondary">
                  {project.architecture}
                </p>
              ) : null}

              {project.architectureLayers.length > 0 ? (
                <ol className="space-y-3">
                  {project.architectureLayers.map((layer, index) => (
                    <li
                      key={layer.layer}
                      className="rounded-lg border border-border bg-elevated p-5"
                    >
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="font-mono text-xs font-medium text-accent">
                          0{index + 1}
                        </span>
                        <h3 className="text-base font-semibold text-ink-primary">
                          {layer.layer}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {layer.summary}
                      </p>
                      {layer.components && layer.components.length > 0 ? (
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {layer.components.map((component) => (
                            <li key={component}>
                              <Badge>{component}</Badge>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ol>
              ) : null}
            </div>
          ) : (
            <h2 id="case-study-architecture-heading" className="sr-only">
              Major Features
            </h2>
          )}

          {hasFeatures ? (
            <div className="rounded-lg border border-border bg-elevated p-6 sm:p-8">
              <h3 className="text-lg font-semibold tracking-tight text-ink-primary">
                Major Implemented Features
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.majorFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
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
