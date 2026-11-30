import { ProjectArchitectureSection } from '@/components/projects/ProjectArchitectureSection'
import { ProjectCaseStudyHeader } from '@/components/projects/ProjectCaseStudyHeader'
import { ProjectEngineeringDetails } from '@/components/projects/ProjectEngineeringDetails'
import { ProjectOutcomesAndRelated } from '@/components/projects/ProjectOutcomesAndRelated'
import { ProjectOverviewSection } from '@/components/projects/ProjectOverviewSection'
import type { PublicProjectCaseStudy } from '@/types/portfolio'

export interface ProjectCaseStudyPageProps {
  readonly project: PublicProjectCaseStudy
  readonly relatedProjects: readonly PublicProjectCaseStudy[]
}

export function ProjectCaseStudyPage({
  project,
  relatedProjects,
}: ProjectCaseStudyPageProps) {
  return (
    <article aria-labelledby="case-study-title">
      <ProjectCaseStudyHeader project={project} />
      <ProjectOverviewSection project={project} />
      <ProjectArchitectureSection project={project} />
      <ProjectEngineeringDetails project={project} />
      <ProjectOutcomesAndRelated
        project={project}
        relatedProjects={relatedProjects}
      />
    </article>
  )
}
