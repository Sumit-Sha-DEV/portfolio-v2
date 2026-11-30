import type { ReactNode } from 'react'

export type ActionVariant = 'primary' | 'secondary' | 'ghost'

const BASE_CLASSES =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-all duration-150 ease-out active:scale-[0.985] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60'

const VARIANT_CLASSES: Record<ActionVariant, string> = {
  primary:
    'bg-accent text-white shadow-xs hover:bg-accent-hover border border-transparent',
  secondary:
    'bg-elevated text-ink-primary border border-border-strong shadow-xs hover:border-ink-muted hover:bg-surface',
  ghost:
    'bg-transparent text-ink-secondary hover:text-ink-primary hover:bg-surface border border-transparent',
}

export interface ActionLinkProps {
  readonly href: string
  readonly children: ReactNode
  readonly variant?: ActionVariant
  readonly external?: boolean
  readonly className?: string
  readonly onClick?: () => void
  readonly ariaLabel?: string
}

export function ActionLink({
  href,
  children,
  variant = 'secondary',
  external = false,
  className = '',
  onClick,
  ariaLabel,
}: ActionLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </a>
  )
}

export interface ActionButtonProps {
  readonly children: ReactNode
  readonly variant?: ActionVariant
  readonly className?: string
  readonly onClick?: () => void
  readonly type?: 'button' | 'submit' | 'reset'
  readonly disabled?: boolean
  readonly ariaLabel?: string
}

export function ActionButton({
  children,
  variant = 'secondary',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ariaLabel,
}: ActionButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </button>
  )
}
