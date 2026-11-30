import { describe, expect, it } from 'vitest'
import { parseHashRoute } from '@/hooks/useHashRoute'

describe('parseHashRoute', () => {
  it('resolves empty, root, and #top hashes to homepage', () => {
    expect(parseHashRoute('')).toEqual({ kind: 'home', sectionId: null })
    expect(parseHashRoute('#')).toEqual({ kind: 'home', sectionId: null })
    expect(parseHashRoute('#top')).toEqual({ kind: 'home', sectionId: null })
    expect(parseHashRoute('#/')).toEqual({ kind: 'home', sectionId: null })
  })

  it('resolves homepage section anchor hashes', () => {
    expect(parseHashRoute('#projects')).toEqual({
      kind: 'home',
      sectionId: 'projects',
    })
    expect(parseHashRoute('#skills')).toEqual({
      kind: 'home',
      sectionId: 'skills',
    })
    expect(parseHashRoute('#contact')).toEqual({
      kind: 'home',
      sectionId: 'contact',
    })
  })

  it('parses valid case-study routes, trailing slashes, queries, and encoded slugs', () => {
    expect(parseHashRoute('#/projects/real-estate-app')).toEqual({
      kind: 'project',
      slug: 'real-estate-app',
    })
    expect(parseHashRoute('#/projects/real-estate-app/')).toEqual({
      kind: 'project',
      slug: 'real-estate-app',
    })
    expect(parseHashRoute('#/projects/real-estate-app?utm_source=linkedin')).toEqual({
      kind: 'project',
      slug: 'real-estate-app',
    })
    expect(parseHashRoute('#/projects/crm%20system')).toEqual({
      kind: 'project',
      slug: 'crm system',
    })
  })

  it('returns not-found for malformed, nested, empty, or invalidly encoded routes', () => {
    expect(parseHashRoute('#/projects')).toEqual({
      kind: 'not-found',
      rawPath: '/projects',
    })
    expect(parseHashRoute('#/projects/')).toEqual({
      kind: 'not-found',
      rawPath: '/projects',
    })
    expect(parseHashRoute('#/projects/%20')).toEqual({
      kind: 'not-found',
      rawPath: '/projects/%20',
    })
    expect(parseHashRoute('#/projects/foo/bar')).toEqual({
      kind: 'not-found',
      rawPath: '/projects/foo/bar',
    })
    expect(parseHashRoute('#/projects/%E0%A4%A')).toEqual({
      kind: 'not-found',
      rawPath: '/projects/%E0%A4%A',
    })
    expect(parseHashRoute('#/unknown-page')).toEqual({
      kind: 'not-found',
      rawPath: '/unknown-page',
    })
  })
})
