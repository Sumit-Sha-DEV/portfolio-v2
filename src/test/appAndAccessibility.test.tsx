import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import axe from 'axe-core'
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { describe, expect, it, vi } from 'vitest'
import { App } from '@/App'
import { Header } from '@/components/layout/Header'
import { CaseStudyNotFound } from '@/components/projects/CaseStudyNotFound'
import { ProjectCaseStudyPage } from '@/components/projects/ProjectCaseStudyPage'
import { ProjectGallery } from '@/components/projects/ProjectGallery'
import { ContactSection } from '@/components/sections/ContactSection'
import { ProjectCard } from '@/components/sections/ProjectCard'
import type { PublicProjectCaseStudy } from '@/types/portfolio'

const SAMPLE_PROJECT: PublicProjectCaseStudy = {
  id: 're-app',
  slug: 'real-estate-portal',
  name: 'Real-Estate Portal',
  category: 'Full-Stack Real-Estate Platform',
  shortDescription: 'Verified full-stack property management application.',
  overview:
    'Built to streamline internal property operations and client listing discovery.',
  problem: 'Manual listing coordination across agents and internal staff.',
  targetUsers: 'Internal property advisors and operations leads.',
  solution: 'Unified React frontend with REST API workflows.',
  role: 'Full Stack Developer',
  timeline: null,
  technologyStack: ['React', 'TypeScript', 'Node.js'],
  architecture: 'Modular REST API and typed React client.',
  architectureLayers: [
    {
      layer: 'Frontend UI',
      summary: 'Typed React forms and route-split views.',
      components: ['React', 'TypeScript'],
    },
  ],
  majorFeatures: ['Property CRUD', 'Role-based dashboard'],
  engineeringDecisions: [
    {
      decision: 'Strict TypeScript contracts across API boundaries',
      rationale: 'Prevents schema drift between client and server.',
      tradeoff: 'Requires maintaining shared validation schemas.',
    },
  ],
  technicalChallenges: [
    {
      challenge: 'Complex multi-step listing form validation',
      solution: 'Composed schema-validated sections with field-level errors.',
    },
  ],
  screenshots: [],
  liveUrl: 'https://example.com',
  repositoryUrl: 'https://github.com/Sumit-Sha-DEV/sample',
  repositoryVisibility: 'public',
  repositoryDisclosure: null,
  verifiedOutcomes: ['Consolidated listing workflows into a single web tool.'],
  metrics: [],
  disclosureLimitations: 'Internal client data is omitted from public screenshots.',
  projectStatus: 'production',
  featured: true,
}

async function runAccessibilityAudit(container: HTMLElement) {
  const results = await axe.run(container, {
    rules: {
      // jsdom does not implement canvas contrast computation
      'color-contrast': { enabled: false },
    },
  })
  expect(results.violations).toEqual([])
}

describe('Portfolio App routing, gating, interactions, and accessibility', () => {
  it('renders homepage with semantic landmarks, gated content, and zero axe violations', async () => {
    const { container } = render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: /Full Stack Developer/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(
      screen.getAllByText('B.Sc. in Computer Science'),
    ).toHaveLength(2)
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'Build Wealth Realtors Website',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', {
        name: /Open Build Wealth Realtors Website live project in a new tab/i,
      }),
    ).toHaveAttribute('href', 'https://buildwealthrealtors.com/')
    expect(
      screen.getByRole('link', {
        name: /Open Build Wealth Realtors Website GitHub repository in a new tab/i,
      }),
    ).toHaveAttribute(
      'href',
      'https://github.com/buildwealthrealtorspvtltd/BWR-Website',
    )
    expect(
      screen.getByText(/Personal showcase clone/i),
    ).toBeInTheDocument()
    expect(screen.getByText('5 screenshots')).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: /Build Wealth Realtors homepage featuring property search bar/i,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', {
        name: /View Production Case Study/i,
      }),
    ).toHaveAttribute('href', '#/projects/build-wealth-realtors-website')

    // Ensure unverified data never leaks onto the page
    expect(container.textContent).not.toContain('14,500+')
    expect(container.textContent).not.toContain('Meta Ads')

    await runAccessibilityAudit(container)
  })

  it('navigates to published Build Wealth Realtors case study and blocks unpublished slugs', async () => {
    render(<App />)

    act(() => {
      window.location.hash = '#/projects/build-wealth-realtors-website'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Build Wealth Realtors Website',
      }),
    ).toBeInTheDocument()
    expect(document.title).toContain('Build Wealth Realtors Website')
    expect(screen.getByText('App Router Pages')).toBeInTheDocument()
    expect(screen.getByText('1 / 5')).toBeInTheDocument()

    act(() => {
      window.location.hash = '#/projects/crm-workflow-system'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /Project Case Study Not Found/i,
      }),
    ).toBeInTheDocument()
    expect(document.title).toContain('Project Not Found')

    // Simulate navigating back to homepage projects section
    act(() => {
      window.location.hash = '#projects'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    await waitFor(() => {
      expect(document.title).toBe(
        'Full Stack Developer Portfolio | React, Next.js & TypeScript',
      )
    })
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /Full Stack Developer/i,
      }),
    ).toBeInTheDocument()
  })

  it('supports Escape key closing and focus restoration in mobile navigation', async () => {
    render(
      <MotionConfig reducedMotion="always">
        <Header
          brandLabel="Sumit-Sha-DEV"
          githubUrl="https://github.com/Sumit-Sha-DEV"
          resumeUrl={null}
          activeSectionId={null}
        />
      </MotionConfig>,
    )

    const toggleButton = screen.getByRole('button', {
      name: /Open navigation menu/i,
    })
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(toggleButton)
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true')
    expect(
      screen.getByRole('navigation', { name: /Mobile navigation/i }),
    ).toBeInTheDocument()

    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => {
      expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
    })
    expect(document.activeElement).toBe(toggleButton)
  })

  it('renders case-study detail page cleanly with no nested links or axe violations', async () => {
    const { container } = render(
      <main>
        <ProjectCaseStudyPage
          project={SAMPLE_PROJECT}
          relatedProjects={[]}
        />
      </main>,
    )

    expect(
      screen.getByRole('heading', { level: 1, name: 'Real-Estate Portal' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Public Disclosure Note')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /live project in a new tab/i }),
    ).toHaveAttribute('target', '_blank')
    expect(
      screen.getByRole('link', { name: /GitHub repository in a new tab/i }),
    ).toHaveAttribute('target', '_blank')

    await runAccessibilityAudit(container)
  })

  it('renders flagship ProjectCard links cleanly without nested interactive elements', () => {
    const { container } = render(
      <LazyMotion features={domAnimation}>
        <ProjectCard
          project={SAMPLE_PROJECT}
          caseStudyHref="#/projects/real-estate-portal"
        />
      </LazyMotion>,
    )

    expect(screen.getByText('Featured Project')).toBeInTheDocument()
    expect(
      screen.getByText('Full-Stack Real-Estate Platform'),
    ).toBeInTheDocument()
    const links = container.querySelectorAll('a')
    expect(links.length).toBe(3)
    for (const link of links) {
      expect(link.querySelector('a, button')).toBeNull()
    }
  })

  it('supports multi-screenshot gallery selection and returns null when empty', async () => {
    const empty = render(
      <ProjectGallery projectName="Empty" screenshots={[]} />,
    )
    expect(empty.container).toBeEmptyDOMElement()
    empty.unmount()

    const { container } = render(
      <LazyMotion features={domAnimation}>
        <ProjectGallery
          projectName="Real-Estate Portal"
          screenshots={[
            {
              src: '/portfolio-v2/shots/home.png',
              alt: 'Homepage property search view',
              caption: 'Main landing view',
            },
            {
              src: '/portfolio-v2/shots/listings.png',
              alt: 'Filtered property listings view',
              caption: 'Listings view',
            },
          ]}
        />
      </LazyMotion>,
    )

    expect(screen.getByText('Main landing view')).toBeInTheDocument()
    const secondButton = screen.getByRole('button', {
      name: /View screenshot 2: Filtered property listings view/i,
    })
    fireEvent.click(secondButton)
    expect(secondButton).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Listings view')).toBeInTheDocument()

    // Keyboard navigation back with ArrowLeft
    fireEvent.keyDown(secondButton, { key: 'ArrowLeft' })
    const firstButton = screen.getByRole('button', {
      name: /View screenshot 1: Homepage property search view/i,
    })
    expect(firstButton).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Main landing view')).toBeInTheDocument()

    await runAccessibilityAudit(container)
  })

  it('displays private repository disclosure instead of repo link when visibility is private', () => {
    render(
      <ProjectCard
        project={{
          ...SAMPLE_PROJECT,
          repositoryUrl: null,
          repositoryVisibility: 'private',
        }}
        caseStudyHref="#/projects/real-estate-portal"
      />,
    )

    expect(screen.getByText('Private Repository')).toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: /GitHub repository/i }),
    ).toBeNull()
  })

  it('renders CaseStudyNotFound cleanly without axe violations', async () => {
    const { container } = render(
      <main>
        <CaseStudyNotFound hasPublishableProjects={false} />
      </main>,
    )
    await runAccessibilityAudit(container)
  })

  it('copies verified email with accessible live-region feedback', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.assign(navigator, { clipboard: { writeText } })

    render(
      <ContactSection
        contact={{
          email: 'dev@example.com',
          resumeUrl: null,
          inquiryNote: 'Open to remote roles.',
        }}
        socialProfiles={[]}
      />,
    )

    const copyButton = screen.getByRole('button', {
      name: /Copy email address/i,
    })
    fireEvent.click(copyButton)

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('dev@example.com')
      expect(screen.getByText('Copied')).toBeInTheDocument()
    })
  })
})
