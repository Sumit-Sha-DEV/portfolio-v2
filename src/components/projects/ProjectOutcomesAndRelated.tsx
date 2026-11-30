import { ArrowLeft, Info } from 'lucide-react'
import { ProjectCard } from '@/components/sections/ProjectCard'
import { ActionLink } from '@/components/ui/ActionLink'
import { Container } from '@/components/ui/Container'
import type { PublicProjectCaseStudy } from '@/types/portfolio'

export interface ProjectOutcomesAndRelatedProps {
  readonly project: PublicProjectCaseStudy
  readonly relatedProjects: readonly PublicProjectCaseStudy[]
}

export function ProjectOutcomesAndRelated({
  project,
  relatedProjects,
}: ProjectOutcomesAndRelatedProps) {
  const hasOutcomes = project.verifiedOutcomes.length > 0
  const hasDisclosure = Boolean(project.disclosureLimitations)
  const hasRelated = relatedProjects.length > 0

  return (
    <section
      aria-label="Outcomes and related projects"
      className="bg-canvas py-12 md:py-16"
    >
      <Container>
        <div className="max-w-4xl space-y-10">
          {hasOutcomes ? (
            <div className="rounded-lg border border-border bg-elevated p-6 sm:p-8">
              <h2 className="text-xl font-semibold tracking-tight text-ink-primary">
                Verified Outcomes
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.verifiedOutcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {hasDisclosure ? (
            <div className="rounded-lg border border-warning-border bg-warning-soft p-5">
              <div className="flex items-start gap-3">
                <Info
                  className="mt-0.5 size-5 shrink-0 text-warning"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-sm font-semibold text-ink-primary">
                    Public Disclosure Note
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {project.disclosureLimitations}
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {hasRelated ? (
            <div className="space-y-5 border-t border-border pt-10">
              <h2 className="text-xl font-semibold tracking-tight text-ink-primary sm:text-2xl">
                Related Projects
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {relatedProjects.map((related) => (
                  <ProjectCard
                    key={related.id}
                    project={related}
                    caseStudyHref={`#/projects/${encodeURIComponent(related.slug)}`}
                  />
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
            <ActionLink href="#projects" variant="secondary">
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Back to All Projects</span>
            </ActionLink>
            <ActionLink href="#contact" variant="primary">
              <span>Discuss This Work</span>
            </ActionLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
