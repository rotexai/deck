import { act, fireEvent, render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { en } from '../src/content/en'
import { Deck } from '../src/deck/Deck'
import { SWIPE_PX } from '../src/deck/phone'
import { SLIDES } from '../src/slides'
import { media } from './setup'

// Spec 261127: the phone layout's controls, bottom bar, taps and swipes.
const at = (c: HTMLElement) => {
  const v = c.querySelector('.viewport') as HTMLElement
  return `${v.dataset.slide}.${v.dataset.step}`
}

function phoneDeck(hash = '') {
  media.phone = true
  media.reduced = true
  window.history.replaceState(null, '', `/${hash}`)
  const r = render(<Deck />)
  const stage = r.container.querySelector('.stage') as HTMLElement
  // jsdom lays nothing out: give the slide area a 400px width for the tap zones.
  stage.getBoundingClientRect = () => ({ left: 0, top: 0, right: 400, bottom: 700, width: 400, height: 700, x: 0, y: 0, toJSON: () => ({}) })
  return { ...r, stage }
}

const drag = (el: Element, from: [number, number], to: [number, number], target: Element = el) =>
  act(() => {
    fireEvent.pointerDown(target, { clientX: from[0], clientY: from[1], pointerId: 1, isPrimary: true, button: 0 })
    fireEvent.pointerUp(target, { clientX: to[0], clientY: to[1], pointerId: 1, isPrimary: true, button: 0 })
  })
const tap = (el: Element, x: number, target?: Element) => drag(el, [x, 300], [x, 300], target)

describe('R1-R3 phone layout', () => {
  it('keeps the zoomed stage and no bottom bar outside phone mode', () => {
    const { container } = render(<Deck />)
    expect(container.querySelector('.viewport')?.hasAttribute('data-phone')).toBe(false)
    expect(container.querySelector('.phone-nav')).toBeNull()
    expect(container.querySelector('.stage .deck-controls')).not.toBeNull()
  })

  it('puts the controls and the bottom bar outside an unzoomed stage', () => {
    const { container, stage } = phoneDeck()
    expect(container.querySelector('.viewport')?.hasAttribute('data-phone')).toBe(true)
    expect(stage.querySelector('.deck-controls')).toBeNull()
    expect(container.querySelector('.viewport > .deck-controls')).not.toBeNull()
    expect(container.querySelector('.phone-nav .nav-count')?.textContent).toBe(`01 / ${SLIDES.length}`)
  })

  it('moves one step with Next and Previous, disabled at either end', () => {
    const { container, getByRole } = phoneDeck()
    const prev = getByRole('button', { name: en.deck.prev }) as HTMLButtonElement
    const next = getByRole('button', { name: en.deck.next }) as HTMLButtonElement
    expect(prev.disabled).toBe(true)
    act(() => void fireEvent.click(next))
    expect(at(container)).toBe(SLIDES[0].steps > 1 ? '1.1' : '2.0')
    act(() => void fireEvent.click(prev))
    expect(at(container)).toBe('1.0')
    const lastSteps = SLIDES[SLIDES.length - 1].steps
    act(() => void fireEvent.keyDown(window, { key: 'End' }))
    for (let k = 1; k < lastSteps; k++) act(() => void fireEvent.click(next))
    expect(at(container)).toBe(`${SLIDES.length}.${lastSteps - 1}`)
    expect(next.disabled).toBe(true)
  })
})

describe('R4 taps', () => {
  it('a tap on the right two-thirds steps forward, on the left third steps back', () => {
    const { container, stage } = phoneDeck('#3')
    tap(stage, 300)
    expect(at(container)).toBe('3.1')
    tap(stage, 100)
    expect(at(container)).toBe('3.0')
  })

  it('ignores taps on links and buttons inside the slide', () => {
    const { container, stage } = phoneDeck()
    tap(stage, 300, stage.querySelector('.qr-card') as Element)
    expect(at(container)).toBe('1.0')
  })
})

describe('R5 swipes', () => {
  it('a swipe left opens the next slide at its first step; right, the previous at its last', () => {
    const { container, stage } = phoneDeck('#3')
    drag(stage, [300, 300], [300 - SWIPE_PX - 2, 310])
    expect(at(container)).toBe('4.0')
    drag(stage, [100, 300], [100 + SWIPE_PX + 2, 290])
    expect(at(container)).toBe(`3.${SLIDES[2].steps - 1}`)
  })

  it('a vertical drag scrolls and does not change slide', () => {
    const { container, stage } = phoneDeck('#3')
    drag(stage, [200, 500], [230, 200])
    expect(at(container)).toBe('3.0')
  })
})
