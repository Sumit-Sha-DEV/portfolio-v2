import { useEffect, useState } from 'react'

/**
 * Tracks the currently visible homepage section ID using IntersectionObserver.
 * Returns `null` when inactive (e.g., on case-study routes).
 */
export function useActiveSection(
  sectionIds: readonly string[],
  enabled: boolean,
): string | null {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === 'undefined') {
      return
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        const topEntry = visible[0]
        if (topEntry?.target.id) {
          setActiveId(topEntry.target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.25, 0.5],
      },
    )

    for (const element of elements) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [enabled, sectionIds])

  return enabled ? activeId : null
}
