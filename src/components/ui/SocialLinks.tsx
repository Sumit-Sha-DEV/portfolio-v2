import { ArrowUpRight, Globe } from 'lucide-react'
import type { PublicSocialProfile, SocialPlatformId } from '@/types/portfolio'

function SocialIcon({ id }: { readonly id: SocialPlatformId }) {
  switch (id) {
    case 'github':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-4 shrink-0"
        >
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-4 shrink-0"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4 shrink-0"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      )
    case 'facebook':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-4 shrink-0"
        >
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      )
    default:
      return <Globe className="size-4 shrink-0" aria-hidden="true" />
  }
}

export interface SocialLinksProps {
  readonly profiles: readonly PublicSocialProfile[]
  readonly variant?: 'pill' | 'inline'
  readonly className?: string
}

export function SocialLinks({
  profiles,
  variant = 'pill',
  className = '',
}: SocialLinksProps) {
  if (profiles.length === 0) {
    return null
  }

  return (
    <ul
      aria-label="Social and developer profiles"
      className={`flex flex-wrap items-center gap-2.5 ${className}`.trim()}
    >
      {profiles.map((profile) => (
        <li key={profile.id}>
          <a
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${profile.label} profile in a new tab`}
            className={
              variant === 'pill'
                ? 'inline-flex min-h-11 items-center gap-2 rounded-md border border-border-strong bg-elevated px-3.5 py-2 text-sm font-medium text-ink-primary shadow-xs transition-all duration-150 hover:-translate-y-px hover:border-ink-muted hover:bg-surface active:translate-y-0'
                : 'inline-flex min-h-11 items-center gap-1.5 text-sm text-ink-secondary transition-colors duration-150 hover:text-ink-primary'
            }
          >
            <SocialIcon id={profile.id} />
            <span>{profile.label}</span>
            <ArrowUpRight className="size-3.5 text-ink-muted" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
