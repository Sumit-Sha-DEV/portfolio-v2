import { useEffect, useState } from 'react'

export type HashRoute =
  | { readonly kind: 'home'; readonly sectionId: string | null }
  | { readonly kind: 'project'; readonly slug: string }
  | { readonly kind: 'not-found'; readonly rawPath: string }

const PROJECT_ROUTE_PREFIX = '/projects/'

export function parseHashRoute(rawHash: string): HashRoute {
  if (!rawHash || rawHash === '#' || rawHash === '#top') {
    return { kind: 'home', sectionId: null }
  }

  const withoutPrefix = rawHash.startsWith('#') ? rawHash.slice(1) : rawHash

  if (!withoutPrefix.startsWith('/')) {
    return {
      kind: 'home',
      sectionId: withoutPrefix || null,
    }
  }

  const pathOnly = withoutPrefix.split('?')[0] ?? withoutPrefix
  const normalizedPath =
    pathOnly.length > 1 ? pathOnly.replace(/\/+$/, '') : pathOnly

  if (normalizedPath === '/') {
    return { kind: 'home', sectionId: null }
  }

  if (normalizedPath.startsWith(PROJECT_ROUTE_PREFIX)) {
    const rawSlug = normalizedPath.slice(PROJECT_ROUTE_PREFIX.length)

    if (!rawSlug || rawSlug.includes('/')) {
      return { kind: 'not-found', rawPath: normalizedPath }
    }

    try {
      const decodedSlug = decodeURIComponent(rawSlug).trim()
      if (!decodedSlug) {
        return { kind: 'not-found', rawPath: normalizedPath }
      }
      return { kind: 'project', slug: decodedSlug }
    } catch {
      return { kind: 'not-found', rawPath: normalizedPath }
    }
  }

  return { kind: 'not-found', rawPath: normalizedPath }
}

export function useHashRoute(): HashRoute {
  const [route, setRoute] = useState<HashRoute>(() =>
    parseHashRoute(window.location.hash),
  )

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash))
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return route
}
