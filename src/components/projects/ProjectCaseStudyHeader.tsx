import { ArrowLeft, ArrowUpRight, Code2, Lock } from 'lucide-react'
import { ActionLink } from '@/components/ui/ActionLink'
import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/ui/Container'
import { PROJECT_STATUS_LABELS } from '@/lib/content'
import type { PublicProjectCaseStudy } from '@/types/portfolio'

export interface ProjectCaseStudyHeaderProps {
  readonly project: PublicProjectCaseStudy
}

export function ProjectCaseStudyHeader({
  project,
}: ProjectCaseStudyHeaderProps) {
  const metadataCount =
    (project.role ? 1 : 0) +
    (project.timeline ? 1 : 0) +
    project.metrics.length
  const hasMetadataStrip = metadataCount > 0
  const metadataGridCols =
    metadataCount === 1
      ? 'sm:grid-cols-1'
      : metadataCount === 2
        ? 'sm:grid-cols-2'
        : metadataCount === 3
          ? 'sm:grid-cols-3'
          : 'sm:grid-cols-2 lg:grid-cols-4'

  const isRestrictedRepo =
    !project.repositoryUrl &&
    (project.repositoryVisibility === 'private' ||
      project.repositoryVisibility === 'nda')

  return (
    <div className="border-b border-border bg-canvas py-12 md:py-16">
      <Container>
        <div className="max-w-4xl">
          <a
            href="#projects"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:text-accent"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </a>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.featured ? (
              <Badge variant="accent">Featured Project</Badge>
            ) : null}
            <Badge
              variant={
                project.projectStatus === 'production' ? 'status' : 'default'
              }
            >
              {PROJECT_STATUS_LABELS[project.projectStatus]}
            </Badge>
            {project.category ? (
              <span className="font-mono text-xs text-ink-muted">
                {project.category}
              </span>
            ) : null}
          </div>

          <h1
            id="case-study-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl"
          >
            {project.name}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {project.shortDescription}
          </p>

          {project.liveUrl || project.repositoryUrl || isRestrictedRepo ? (
            <div className="mt-6 space-y-2.5">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl ? (
                  <ActionLink
                    href={project.liveUrl}
                    variant="primary"
                    external
                    ariaLabel={`Open ${project.name} live project in a new tab`}
                  >
                    <span>Live Project</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </ActionLink>
                ) : null}

                {project.repositoryUrl ? (
                  <ActionLink
                    href={project.repositoryUrl}
                    variant={project.liveUrl ? 'secondary' : 'primary'}
                    external
                    ariaLabel={`Open ${project.name} GitHub repository in a new tab`}
                  >
                    <Code2 className="size-4" aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </ActionLink>
                ) : isRestrictedRepo ? (
                  <span className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-xs font-mono text-ink-muted">
                    <Lock className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {project.repositoryVisibility === 'nda'
                        ? 'Repository Under NDA'
                        : 'Private Repository'}
                    </span>
                  </span>
                ) : null}
              </div>

              {project.repositoryUrl && project.repositoryDisclosure ? (
                <p className="text-xs leading-relaxed text-ink-muted">
                  {project.repositoryDisclosure}
                </p>
              ) : null}
            </div>
          ) : null}

          {hasMetadataStrip ? (
            <dl
              className={`mt-8 grid grid-cols-1 gap-4 rounded-lg border border-border bg-elevated p-5 ${metadataGridCols}`}
            >
              {project.role ? (
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Role
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink-primary">
                    {project.role}
                  </dd>
                </div>
              ) : null}

              {project.timeline ? (
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Timeline
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink-primary">
                    {project.timeline}
                  </dd>
                </div>
              ) : null}

              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-ink-primary">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </Container>
    </div>
  )
}
