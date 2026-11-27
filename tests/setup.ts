import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'
import { PHONE_QUERY } from '../src/deck/phone'

/** Tests flip these to emulate prefers-reduced-motion and phone mode (spec 261127). */
export const media = { reduced: false, phone: false }

beforeEach(() => {
  media.reduced = false
  media.phone = false
  window.matchMedia = vi.fn((query: string) => ({
    matches: query.includes('reduce') ? media.reduced : query === PHONE_QUERY ? media.phone : false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia
  // jsdom does not implement media playback.
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve())
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  window.history.replaceState(null, '', '/')
})
