import type { ReactNode } from 'react'
import { Container } from '@/components/ui/Container'

export interface SectionProps {
  readonly id: string
  readonly labelledBy: string
  readonly children: ReactNode
  readonly tone?: 'canvas' | 'surface'
  readonly className?: string
}

export function Section({
  id,
  labelledBy,
  children,
  tone = 'canvas',
  className = '',
}: SectionProps) {
  const surfaceClass =
    tone === 'surface'
      ? 'bg-surface border-y border-border'
      : 'bg-canvas'

  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={labelledBy}
      className={`py-16 outline-none md:py-20 lg:py-24 ${surfaceClass} ${className}`.trim()}
    >
      <Container>{children}</Container>
    </section>
  )
}

export interface SectionHeaderProps {
  readonly headingId: string
  readonly eyebrow?: string
  readonly title: string
  readonly description?: string
}

export function SectionHeader({
  headingId,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-2xl md:mb-12">
      {eyebrow ? (
        <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={headingId}
        className="text-2xl font-semibold tracking-tight text-ink-primary sm:text-[1.75rem]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          {description}
        </p>
      ) : null}
    </div>
  )
}
