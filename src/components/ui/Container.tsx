import type { ReactNode } from 'react'

export interface ContainerProps {
  readonly children: ReactNode
  readonly className?: string
  readonly narrow?: boolean
}

export function Container({
  children,
  className = '',
  narrow = false,
}: ContainerProps) {
  const widthClass = narrow ? 'max-w-3xl' : 'max-w-6xl'

  return (
    <div
      className={`mx-auto w-full ${widthClass} px-4 sm:px-6 lg:px-8 ${className}`.trim()}
    >
      {children}
    </div>
  )
}
