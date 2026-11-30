import { ArrowRight, ArrowUpRight, Check, Code2, Lock } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { ActionLink } from '@/components/ui/ActionLink'
import { Badge } from '@/components/ui/Badge'
import { PROJECT_STATUS_LABELS } from '@/lib/content'
import type { PublicProjectCaseStudy } from '@/types/portfolio'

export interface ProjectCardProps {
  readonly project: PublicProjectCaseStudy
  readonly caseStudyHref?: string
}

export function ProjectCard({ project, caseStudyHref }: ProjectCardProps) {
  const leadScreenshot = project.screenshots[0]
  const leadOutcome = project.verifiedOutcomes[0]
  const keyFeatures = project.featured ? project.majorFeatures.slice(0, 3) : []
  const visibleStack = project.technologyStack.slice(0, 6)
  const remainingStackCount =
    project.technologyStack.length - visibleStack.length
  const prefersReducedMotion = useReducedMotion()
  const isFlagship = project.featured
  const hasExternalLinks = Boolean(project.liveUrl || project.repositoryUrl)
  const isRestrictedRepo =
    !project.repositoryUrl &&
    (project.repositoryVisibility === 'private' ||
      project.repositoryVisibility === 'nda')

  return (
    <m.article
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className={`group rounded-lg border border-border bg-elevated shadow-xs transition-all duration-150 hover:border-border-strong hover:shadow-md ${
        isFlagship && leadScreenshot
          ? 'grid grid-cols-1 overflow-hidden lg:col-span-2 lg:grid-cols-12'
          : isFlagship
            ? 'p-6 sm:p-8 lg:col-span-2'
            : 'flex flex-col justify-between p-6'
      }`}
    >
      {isFlagship && leadScreenshot ? (
        <div className="flex min-w-0 flex-col justify-between border-b border-border bg-surface p-4 sm:p-6 lg:col-span-6 lg:border-r lg:border-b-0">
          <div className="overflow-hidden rounded-md border border-border bg-elevated">
            <img
              src={leadScreenshot.src}
              alt={leadScreenshot.alt}
              loading="eager"
              decoding="async"
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015]"
            />
          </div>
          {leadScreenshot.caption || project.screenshots.length > 1 ? (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
              <span>{leadScreenshot.caption ?? leadScreenshot.alt}</span>
              {project.screenshots.length > 1 ? (
                <span className="shrink-0 font-mono font-medium text-ink-secondary">
                  {project.screenshots.length} screenshots
                </span>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      <div
        className={`flex min-w-0 flex-col justify-between ${
          isFlagship && leadScreenshot ? 'p-6 sm:p-8 lg:col-span-6' : 'h-full'
        }`}
      >
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {isFlagship ? (
                <Badge variant="accent">Featured Project</Badge>
              ) : null}
              <Badge
                variant={
                  project.projectStatus === 'production' ? 'status' : 'default'
                }
              >
                {PROJECT_STATUS_LABELS[project.projectStatus]}
              </Badge>
            </div>
            {project.category || project.role ? (
              <span className="font-mono text-xs text-ink-muted">
                {project.category ?? project.role}
              </span>
            ) : null}
          </div>

          <h3 className="text-xl font-semibold tracking-tight text-ink-primary sm:text-2xl">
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
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          ) : null}

          {keyFeatures.length > 0 ? (
            <ul
              aria-label={`${project.name} key capabilities`}
              className="mt-4 space-y-1.5"
            >
              {keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-ink-secondary"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {project.architecture ? (
            <p className="mt-4 rounded-md border border-border bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-ink-secondary">
              <span className="font-mono font-medium text-ink-primary">
                Architecture:{' '}
              </span>
              {project.architecture}
            </p>
          ) : null}

          {isFlagship && leadOutcome ? (
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              <span className="font-mono font-medium text-success">
                Verified outcome:{' '}
              </span>
              {leadOutcome}
            </p>
          ) : null}

          {visibleStack.length > 0 ? (
            <ul
              aria-label={`${project.name} technologies`}
              className="mt-4 flex flex-wrap gap-1.5"
            >
              {visibleStack.map((tech) => (
                <li key={tech}>
                  <Badge variant={isFlagship ? 'core' : 'default'}>
                    {tech}
                  </Badge>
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

        {caseStudyHref || hasExternalLinks || isRestrictedRepo ? (
          <div className="mt-6 space-y-2.5 border-t border-border pt-4">
            <div className="flex flex-wrap items-center gap-2.5">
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
                <span className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs text-ink-muted">
                  <Lock className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {project.repositoryVisibility === 'nda'
                      ? 'Source Under NDA'
                      : 'Private Repository'}
                  </span>
                </span>
              ) : null}

              {caseStudyHref ? (
                <ActionLink
                  href={caseStudyHref}
                  variant={hasExternalLinks ? 'ghost' : 'primary'}
                  ariaLabel={`Read ${project.name} case study`}
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </ActionLink>
              ) : null}
            </div>

            {project.repositoryUrl && project.repositoryDisclosure ? (
              <p className="text-xs leading-relaxed text-ink-muted">
                {project.repositoryDisclosure}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </m.article>
  )
}
