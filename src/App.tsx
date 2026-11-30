import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
} from 'motion/react'
import { useEffect, useRef } from 'react'
import { PageShell } from '@/components/layout/PageShell'
import { CaseStudyNotFound } from '@/components/projects/CaseStudyNotFound'
import { ProjectCaseStudyPage } from '@/components/projects/ProjectCaseStudyPage'
import { AboutSection } from '@/components/sections/AboutSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { experienceSources } from '@/data/experience'
import { educationSources, profileSource } from '@/data/profile'
import { projectSources } from '@/data/projects'
import { seoConfig } from '@/data/seo'
import { skillGroups } from '@/data/skills'
import { contactSource, socialProfileSources } from '@/data/social'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useHashRoute } from '@/hooks/useHashRoute'
import {
  applyDocumentMetadata,
  getRelatedProjects,
  toPublicContact,
  toPublicEducationList,
  toPublicExperienceList,
  toPublicProfile,
  toPublicProjects,
  toPublicSkillGroups,
  toPublicSocialProfiles,
} from '@/lib/content'

const HOMEPAGE_SECTION_IDS = [
  'projects',
  'experience',
  'skills',
  'about',
  'contact',
] as const

const profile = toPublicProfile(profileSource)
const publicSkillGroups = toPublicSkillGroups(skillGroups, {
  homepageOnly: true,
})
const projects = toPublicProjects(projectSources)
const flagshipProject = projects.find((project) => project.featured) ?? null
const experience = toPublicExperienceList(experienceSources)
const education = toPublicEducationList(educationSources)
const socialProfiles = toPublicSocialProfiles(socialProfileSources)
const contact = toPublicContact(contactSource)

const githubUrl =
  socialProfiles.find((item) => item.id === 'github')?.url ?? null
const githubHandle =
  socialProfiles.find((item) => item.id === 'github')?.handle ?? null
const brandLabel = profile.displayName ?? githubHandle ?? 'Developer Portfolio'

const coreTechnologies = publicSkillGroups
  .flatMap((group) => group.items)
  .filter((item) => item.tier === 'core')
  .map((item) => item.name)

export function App() {
  const route = useHashRoute()
  const previousViewRef = useRef<'home' | 'detail'>('home')

  const activeProject =
    route.kind === 'project'
      ? projects.find((project) => project.slug === route.slug) ?? null
      : null

  const isNotFoundView =
    route.kind === 'not-found' ||
    (route.kind === 'project' && activeProject === null)

  const currentView: 'home' | 'detail' =
    route.kind === 'home' ? 'home' : 'detail'

  const viewKey = activeProject
    ? `project-${activeProject.slug}`
    : isNotFoundView
      ? 'not-found'
      : 'home'

  const activeSectionId = useActiveSection(
    HOMEPAGE_SECTION_IDS,
    currentView === 'home',
  )

  useEffect(() => {
    if (route.kind === 'project' && activeProject) {
      applyDocumentMetadata(
        seoConfig.titleTemplate.replace('%s', activeProject.name),
        activeProject.shortDescription,
      )
    } else if (isNotFoundView) {
      applyDocumentMetadata(
        seoConfig.titleTemplate.replace('%s', 'Project Not Found'),
        seoConfig.description,
      )
    } else {
      applyDocumentMetadata(seoConfig.defaultTitle, seoConfig.description)
    }
  }, [activeProject, isNotFoundView, route.kind])

  useEffect(() => {
    const previousView = previousViewRef.current
    previousViewRef.current = currentView

    if (currentView === 'detail') {
      window.scrollTo({ top: 0, behavior: 'auto' })
      const frameId = window.requestAnimationFrame(() => {
        document.getElementById('main-content')?.focus({ preventScroll: true })
      })
      return () => window.cancelAnimationFrame(frameId)
    }

    if (previousView === 'detail') {
      if (route.kind === 'home' && route.sectionId) {
        const targetId = route.sectionId
        const frameId = window.requestAnimationFrame(() => {
          const target = document.getElementById(targetId)
          target?.scrollIntoView({ behavior: 'auto' })
          target?.focus({ preventScroll: true })
        })
        return () => window.cancelAnimationFrame(frameId)
      }
      window.scrollTo({ top: 0, behavior: 'auto' })
      const frameId = window.requestAnimationFrame(() => {
        document.getElementById('main-content')?.focus({ preventScroll: true })
      })
      return () => window.cancelAnimationFrame(frameId)
    }
  }, [currentView, route])

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <PageShell
          brandLabel={brandLabel}
          socialProfiles={socialProfiles}
          resumeUrl={contact.resumeUrl}
          email={contact.email}
          activeSectionId={activeSectionId}
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={viewKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
            >
              {activeProject ? (
                <ProjectCaseStudyPage
                  key={activeProject.slug}
                  project={activeProject}
                  relatedProjects={getRelatedProjects(
                    projects,
                    activeProject.slug,
                  )}
                />
              ) : isNotFoundView ? (
                <CaseStudyNotFound
                  hasPublishableProjects={projects.length > 0}
                />
              ) : (
                <>
                  <HeroSection
                    profile={profile}
                    coreTechnologies={coreTechnologies}
                    socialProfiles={socialProfiles}
                    resumeUrl={contact.resumeUrl}
                    education={education}
                    flagshipProject={flagshipProject}
                  />
                  <ProjectsSection
                    projects={projects}
                    githubUrl={githubUrl}
                  />
                  <ExperienceSection
                    experience={experience}
                    flagshipProjectSlug={flagshipProject?.slug ?? null}
                  />
                  <SkillsSection skillGroups={publicSkillGroups} />
                  <AboutSection profile={profile} education={education} />
                  <ContactSection
                    contact={contact}
                    socialProfiles={socialProfiles}
                  />
                </>
              )}
            </m.div>
          </AnimatePresence>
        </PageShell>
      </MotionConfig>
    </LazyMotion>
  )
}

export default App
