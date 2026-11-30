import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

afterEach(() => {
  cleanup()
  window.location.hash = ''
})

if (!window.scrollTo) {
  window.scrollTo = vi.fn()
} else {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
}

if (!HTMLElement.prototype.scrollIntoView) {
  HTMLElement.prototype.scrollIntoView = vi.fn()
}
