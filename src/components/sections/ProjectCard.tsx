import { ArrowRight, ArrowUpRight, Code2 } from 'lucide-react'
import { ActionLink } from '@/components/ui/ActionLink'
import { Badge } from '@/components/ui/Badge'
import type { ProjectStatus, PublicProjectCaseStudy } from '@/types/portfolio'

const STATUS_LABELS: Record<ProjectStatus, string> = {
  production: 'Production',
  'in-development': 'In Development',
  internal: 'Internal System',
  archived: 'Archived',
  'evaluation-candidate': 'Candidate',
}

export interface ProjectCardProps {
  readonly project: PublicProjectCaseStudy
  readonly caseStudyHref?: string
}

export function ProjectCard({ project, caseStudyHref }: ProjectCardProps) {
  const leadScreenshot = project.screenshots[0]
  const visibleStack = project.technologyStack.slice(0, 6)
  const remainingStackCount =
    project.technologyStack.length - visibleStack.length
  const isFlagship = project.featured

  return (
    <article
      className={`rounded-lg border border-border bg-elevated transition-colors duration-150 hover:border-border-strong ${
        isFlagship && leadScreenshot
          ? 'grid grid-cols-1 overflow-hidden lg:col-span-2 lg:grid-cols-12'
          : isFlagship
            ? 'p-6 sm:p-8 lg:col-span-2'
            : 'flex flex-col justify-between p-6'
      }`}
    >
      {isFlagship && leadScreenshot ? (
        <div className="border-b border-border bg-surface lg:col-span-6 lg:border-r lg:border-b-0">
          <img
            src={leadScreenshot.src}
            alt={leadScreenshot.alt}
            loading="lazy"
            className="aspect-[16/10] h-full w-full object-cover"
          />
        </div>
      ) : null}

      <div
        className={`flex flex-col justify-between ${
          isFlagship && leadScreenshot ? 'p-6 sm:p-8 lg:col-span-6' : 'h-full'
        }`}
      >
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <Badge variant={project.projectStatus === 'production' ? 'status' : 'default'}>
              {STATUS_LABELS[project.projectStatus]}
            </Badge>
            {project.role ? (
              <span className="font-mono text-xs text-ink-muted">
                {project.role}
              </span>
            ) : null}
          </div>

          <h3 className="text-xl font-semibold tracking-tight text-ink-primary">
            {project.name}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {project.shortDescription}
          </p>

          {!isFlagship && leadScreenshot ? (
            <div className="mt-4 overflow-hidden rounded-md border border-border bg-surface">
              <img
                src={leadScreenshot.src}
                alt={leadScreenshot.alt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          ) : null}

          {project.architecture ? (
            <p className="mt-4 rounded-md border border-border bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-ink-secondary">
              <span className="font-mono font-medium text-ink-primary">
                Architecture:{' '}
              </span>
              {project.architecture}
            </p>
          ) : null}

          {visibleStack.length > 0 ? (
            <ul
              aria-label={`${project.name} technologies`}
              className="mt-4 flex flex-wrap gap-1.5"
            >
              {visibleStack.map((tech) => (
                <li key={tech}>
                  <Badge>{tech}</Badge>
                </li>
              ))}
              {remainingStackCount > 0 ? (
                <li>
                  <Badge>+{remainingStackCount} more</Badge>
                </li>
              ) : null}
            </ul>
          ) : null}
        </div>

        {caseStudyHref || project.liveUrl || project.repositoryUrl ? (
          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
            {caseStudyHref ? (
              <ActionLink href={caseStudyHref} variant="primary">
                <span>Read Case Study</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </ActionLink>
            ) : null}

            {project.liveUrl ? (
              <ActionLink href={project.liveUrl} variant="secondary" external>
                <span>Live Site</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ActionLink>
            ) : null}

            {project.repositoryUrl ? (
              <ActionLink href={project.repositoryUrl} variant="ghost" external>
                <Code2 className="size-4" aria-hidden="true" />
                <span>Repository</span>
              </ActionLink>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  )
}
