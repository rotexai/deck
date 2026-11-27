import { useEffect, useRef, useSyncExternalStore, type RefObject } from 'react'

/** Phone mode (spec 261127 D1): phones in either orientation and narrow windows get the one-column layout.
 *  This is the only copy of the query; the CSS styles `[data-phone]`, so the two cannot disagree. */
export const PHONE_QUERY = '(max-width: 700px), (max-height: 500px) and (max-width: 1000px)'

function subscribe(cb: () => void) {
  if (typeof window.matchMedia !== 'function') return () => {}
  const mq = window.matchMedia(PHONE_QUERY)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

const isPhone = () => typeof window.matchMedia === 'function' && window.matchMedia(PHONE_QUERY).matches

export function usePhone(): boolean {
  return useSyncExternalStore(subscribe, isPhone, () => false)
}

export interface TouchNav {
  /** One step forward (1) or back (-1), as the arrow keys do. */
  step: (dir: 1 | -1) => void
  /** The next slide at its first step (1), or the previous slide at its last step (-1). */
  slide: (dir: 1 | -1) => void
}

export const SWIPE_PX = 48
const TAP_PX = 10
const TAP_MS = 500
/** A tap in the left third of the slide goes back; anywhere else goes forward (R4). */
const BACK_ZONE = 1 / 3
// Presses on controls, and the press that dismisses the coach mark (on its dim layer), are not page turns.
const NOT_A_TURN = 'a, button, input, select, textarea, label, video, [role="button"], .coach-dim'

/** Taps and swipes on the slide area (R4, R5). Vertical drags are left to the browser, which scrolls the slide and
 *  cancels the pointer; `touch-action: pan-y` in the CSS keeps sideways drags for the swipe. */
export function useTouchNav(ref: RefObject<HTMLElement | null>, on: boolean, nav: TouchNav) {
  const latest = useRef(nav)
  useEffect(() => {
    latest.current = nav
  })
  useEffect(() => {
    const el = ref.current
    if (!on || !el) return
    let start: { x: number; y: number; t: number; id: number } | null = null
    const down = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null
      start = e.isPrimary && e.button <= 0 && !target?.closest(NOT_A_TURN) ? { x: e.clientX, y: e.clientY, t: e.timeStamp, id: e.pointerId } : null
    }
    const up = (e: PointerEvent) => {
      const s = start
      start = null
      if (!s || e.pointerId !== s.id) return
      const dx = e.clientX - s.x
      const dy = e.clientY - s.y
      if (Math.abs(dx) >= SWIPE_PX && Math.abs(dx) > 1.5 * Math.abs(dy)) return latest.current.slide(dx < 0 ? 1 : -1)
      if (Math.abs(dx) >= TAP_PX || Math.abs(dy) >= TAP_PX || e.timeStamp - s.t > TAP_MS) return
      // A tap that ends a text selection is not a page turn.
      if (window.getSelection?.()?.toString()) return
      const box = el.getBoundingClientRect()
      latest.current.step(e.clientX < box.left + box.width * BACK_ZONE ? -1 : 1)
    }
    const cancel = () => {
      start = null
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', cancel)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', cancel)
    }
  }, [ref, on])
}

const EDGE_PX = 16

/** R6: when a step reveals content outside the visible part of the slide, scroll just enough to show it.
 *  `ref` is the slide, which is the scroll container in phone mode. */
export function useRevealScroll(ref: RefObject<HTMLElement | null>, step: number, on: boolean, still: boolean) {
  const seen = useRef<Set<Element> | null>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const now = Array.from(root.querySelectorAll('[data-on]'))
    const before = seen.current
    seen.current = new Set(now)
    // The first render is the slide arriving: it starts at the top.
    if (!on || !before || typeof root.scrollBy !== 'function') return
    let top = Infinity
    let bottom = -Infinity
    for (const el of now) {
      if (before.has(el)) continue
      const r = el.getBoundingClientRect()
      if (!r.width && !r.height) continue
      top = Math.min(top, r.top)
      bottom = Math.max(bottom, r.bottom)
    }
    if (top === Infinity) return
    const box = root.getBoundingClientRect()
    const below = bottom - (box.bottom - EDGE_PX)
    const above = top - (box.top + EDGE_PX)
    // Bring the bottom into view, but never push the top of what was revealed off the top.
    const dy = below > 0 ? Math.min(below, above) : above < 0 ? above : 0
    if (dy) root.scrollBy({ top: dy, behavior: still ? 'auto' : 'smooth' })
  }, [ref, step, on, still])
}
