import type { ReactNode } from 'react'

export type BadgeVariant = 'default' | 'core' | 'accent' | 'status'

export interface BadgeProps {
  readonly children: ReactNode
  readonly variant?: BadgeVariant
  readonly className?: string
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default:
    'border-border bg-surface text-ink-secondary',
  core:
    'border-border-strong bg-elevated font-medium text-ink-primary',
  accent:
    'border-accent-border bg-accent-soft text-accent-hover',
  status:
    'border-success-border bg-success-soft text-success',
}

export function Badge({
  children,
  variant = 'default',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded border px-2.5 py-1 font-mono text-xs leading-tight tracking-wide ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  )
}
