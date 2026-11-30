import { ArrowUpRight, FileText, Menu, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { Container } from '@/components/ui/Container'

interface NavItem {
  readonly id: string
  readonly label: string
  readonly href: string
}

const SECTION_LINKS: readonly NavItem[] = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export interface HeaderProps {
  readonly brandLabel: string
  readonly githubUrl: string | null
  readonly resumeUrl: string | null
  readonly activeSectionId: string | null
}

export function Header({
  brandLabel,
  githubUrl,
  resumeUrl,
  activeSectionId,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const mobileMenuId = useId()
  const toggleButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!mobileMenuOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
        toggleButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <a
            href="#top"
            onClick={closeMenu}
            className="inline-flex min-h-11 min-w-0 items-center gap-2 font-semibold tracking-tight text-ink-primary transition-colors duration-150 hover:text-accent"
          >
            <span className="shrink-0 font-mono text-xs text-accent" aria-hidden="true">
              ~/
            </span>
            <span className="truncate">{brandLabel}</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {SECTION_LINKS.map((item) => {
              const isActive = activeSectionId === item.id
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-accent-soft text-accent'
                      : 'text-ink-secondary hover:bg-surface hover:text-ink-primary'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}

            <span className="mx-2 h-4 w-px bg-border" aria-hidden="true" />

            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 rounded-md px-3 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:bg-surface hover:text-ink-primary"
              >
                <span>GitHub</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}

            {resumeUrl ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open resume PDF in a new tab"
                className="ml-1 inline-flex min-h-11 items-center gap-1.5 rounded-md border border-border-strong bg-elevated px-3 py-1.5 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-surface"
              >
                <FileText className="size-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>
            ) : null}
          </nav>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuId}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border bg-elevated text-ink-primary transition-colors duration-150 hover:bg-surface md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence initial={false}>
        {mobileMenuOpen ? (
          <m.div
            id={mobileMenuId}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="border-t border-border bg-elevated md:hidden"
          >
            <Container className="py-3">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {SECTION_LINKS.map((item) => {
                  const isActive = activeSectionId === item.id
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={isActive ? 'location' : undefined}
                      className={`inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors duration-150 ${
                        isActive
                          ? 'bg-accent-soft text-accent'
                          : 'text-ink-secondary hover:bg-surface hover:text-ink-primary'
                      }`}
                    >
                      {item.label}
                    </a>
                  )
                })}

                {githubUrl || resumeUrl ? (
                  <div className="mt-2 flex flex-wrap gap-2 border-t border-border pt-3">
                    {githubUrl ? (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeMenu}
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md border border-border-strong bg-canvas px-3 text-sm font-medium text-ink-primary hover:bg-surface"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ) : null}

                    {resumeUrl ? (
                      <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeMenu}
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md bg-accent px-3 text-sm font-medium text-white hover:bg-accent-hover"
                      >
                        <FileText className="size-3.5" aria-hidden="true" />
                        <span>Resume</span>
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </nav>
            </Container>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
