import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { ProjectCard } from '@/components/sections/ProjectCard'
import { ActionLink } from '@/components/ui/ActionLink'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { PublicProjectCaseStudy } from '@/types/portfolio'

export interface ProjectsSectionProps {
  readonly projects: readonly PublicProjectCaseStudy[]
  readonly githubUrl: string | null
}

const ENGINEERING_DOMAINS = [
  {
    title: 'Full-Stack Web Applications',
    detail:
      'End-to-end TypeScript applications connecting React and Next.js interfaces with Node.js/Express REST APIs and relational or document databases.',
  },
  {
    title: 'Real-Estate & Business Workflows',
    detail:
      'Domain-specific property management, authentication/authorization flows, CRM integrations, and operational workflow tooling.',
  },
  {
    title: 'Component & State Architecture',
    detail:
      'Maintainable UI systems using Tailwind CSS, TanStack Query, Redux Toolkit, React Hook Form, and schema-driven Zod validation.',
  },
] as const

export function ProjectsSection({
  projects,
  githubUrl,
}: ProjectsSectionProps) {
  return (
    <Section id="projects" labelledBy="projects-heading" tone="surface">
      <SectionHeader
        headingId="projects-heading"
        eyebrow="Selected Work"
        title="Featured Projects"
        description={
          projects.length > 0
            ? 'Production-oriented applications and technical case studies, published with verified architecture and deployment details.'
            : 'Application focus areas across full-stack web engineering, API design, and business workflow software.'
        }
      />

      {projects.length > 0 ? (
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                caseStudyHref={`#/projects/${encodeURIComponent(project.slug)}`}
              />
            ))}
          </div>
        </Reveal>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ENGINEERING_DOMAINS.map((domain) => (
              <article
                key={domain.title}
                className="rounded-lg border border-border bg-elevated p-6"
              >
                <h3 className="text-base font-semibold text-ink-primary">
                  {domain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {domain.detail}
                </p>
              </article>
            ))}
          </div>

          {githubUrl ? (
            <div className="flex flex-col items-start justify-between gap-4 rounded-lg border border-border bg-elevated p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <FolderGit2
                  className="mt-0.5 size-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <p className="text-sm leading-relaxed text-ink-secondary">
                  Detailed project case studies with architecture breakdowns and
                  screenshots are curated individually as repositories are
                  verified. Public repositories are available on GitHub.
                </p>
              </div>
              <ActionLink
                href={githubUrl}
                variant="secondary"
                external
                className="shrink-0"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ActionLink>
            </div>
          ) : null}
        </div>
      )}
    </Section>
  )
}
