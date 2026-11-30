import { MotionConfig } from 'motion/react'
import { PageShell } from '@/components/layout/PageShell'
import { AboutSection } from '@/components/sections/AboutSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { experienceSources } from '@/data/experience'
import {
  contactSource,
  educationSources,
  profileSource,
  socialProfileSources,
} from '@/data/profile'
import { projectSources } from '@/data/projects'
import { skillGroups } from '@/data/skills'
import {
  toPublicContact,
  toPublicEducationList,
  toPublicExperienceList,
  toPublicProfile,
  toPublicProjects,
  toPublicSkillGroups,
  toPublicSocialProfiles,
} from '@/lib/content'

export function App() {
  const profile = toPublicProfile(profileSource)
  const publicSkillGroups = toPublicSkillGroups(skillGroups, {
    homepageOnly: true,
  })
  const projects = toPublicProjects(projectSources)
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

  return (
    <MotionConfig reducedMotion="user">
      <PageShell
        brandLabel={brandLabel}
        socialProfiles={socialProfiles}
        resumeUrl={contact.resumeUrl}
        email={contact.email}
      >
        <HeroSection
          profile={profile}
          coreTechnologies={coreTechnologies}
          githubUrl={githubUrl}
          resumeUrl={contact.resumeUrl}
        />
        <ProjectsSection projects={projects} />
        <ExperienceSection experience={experience} />
        <SkillsSection skillGroups={publicSkillGroups} />
        <AboutSection profile={profile} education={education} />
        <ContactSection contact={contact} socialProfiles={socialProfiles} />
      </PageShell>
    </MotionConfig>
  )
}

export default App
