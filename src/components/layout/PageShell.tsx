import type { ReactNode } from 'react'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import type { PublicSocialProfile } from '@/types/portfolio'

export interface PageShellProps {
  readonly brandLabel: string
  readonly socialProfiles: readonly PublicSocialProfile[]
  readonly resumeUrl: string | null
  readonly email: string | null
  readonly activeSectionId: string | null
  readonly children: ReactNode
}

export function PageShell({
  brandLabel,
  socialProfiles,
  resumeUrl,
  email,
  activeSectionId,
  children,
}: PageShellProps) {
  const githubProfile = socialProfiles.find((item) => item.id === 'github')

  return (
    <div
      id="top"
      className="flex min-h-screen flex-col overflow-x-clip bg-canvas text-ink-primary"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Header
        brandLabel={brandLabel}
        githubUrl={githubProfile?.url ?? null}
        resumeUrl={resumeUrl}
        activeSectionId={activeSectionId}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <Footer
        brandLabel={brandLabel}
        socialProfiles={socialProfiles}
        email={email}
      />
    </div>
  )
}
