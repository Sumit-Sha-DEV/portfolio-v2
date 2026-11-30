import { m, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

export interface RevealProps {
  readonly children: ReactNode
  readonly className?: string
  readonly delay?: number
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion()
  const supportsObserver = typeof IntersectionObserver !== 'undefined'

  if (prefersReducedMotion || !supportsObserver) {
    return <div className={className}>{children}</div>
  }

  return (
    <m.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.3, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </m.div>
  )
}
