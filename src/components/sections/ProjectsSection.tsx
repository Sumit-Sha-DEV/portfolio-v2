import { FolderGit2 } from 'lucide-react'
import { ProjectCard } from '@/components/sections/ProjectCard'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { PublicProjectCaseStudy } from '@/types/portfolio'

export interface ProjectsSectionProps {
  readonly projects: readonly PublicProjectCaseStudy[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <Section id="projects" labelledBy="projects-heading" tone="surface">
      <SectionHeader
        headingId="projects-heading"
        eyebrow="Selected Work"
        title="Featured Projects"
        description="Production-oriented applications and technical case studies, published only after codebase and deployment details are verified."
      />

      {projects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-elevated p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <FolderGit2
              className="mt-0.5 size-5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <h3 className="text-base font-semibold text-ink-primary">
                Project Case Studies Pending Verification
              </h3>
              <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary">
                Candidate repositories, architecture notes, screenshots, and
                deployment links are currently undergoing evidence verification
                before publication. Verified projects will appear here
                automatically once promoted in the content model.
              </p>
            </div>
          </div>
        </div>
      )}
    </Section>
  )
}
