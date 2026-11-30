import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import type { PublicSocialProfile } from '@/types/portfolio'

const CURRENT_YEAR = new Date().getFullYear()

export interface FooterProps {
  readonly brandLabel: string
  readonly socialProfiles: readonly PublicSocialProfile[]
  readonly email: string | null
}

export function Footer({ brandLabel, socialProfiles, email }: FooterProps) {
  return (
    <footer className="border-t border-border bg-canvas py-8">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm text-ink-muted">
            <span className="font-medium text-ink-primary">{brandLabel}</span>
            <span aria-hidden="true"> &middot; </span>
            <span>{CURRENT_YEAR}</span>
          </p>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            {socialProfiles.map((profile) => (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
              >
                <span>{profile.label}</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ))}

            {email ? (
              <a
                href={`mailto:${email}`}
                className="inline-flex min-h-11 items-center text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
              >
                Email
              </a>
            ) : null}

            <a
              href="#top"
              className="inline-flex min-h-11 items-center gap-1 font-medium text-ink-primary transition-colors duration-150 hover:text-accent"
            >
              <span>Top</span>
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
