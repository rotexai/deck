import { useContent } from '../content'
import { pad2 } from './nav'

const LEFT = 'M15.4 6.4 14 5l-7 7 7 7 1.4-1.4L9.8 12z'
const RIGHT = 'M8.6 6.4 10 5l7 7-7 7-1.4-1.4 5.6-5.6z'

function Chevron({ d }: { d: string }) {
  return (
    <svg className="deck-icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

interface PhoneNavProps {
  n: number
  total: number
  first: boolean
  last: boolean
  onPrev: () => void
  onNext: () => void
}

/** Phone mode's bottom bar (spec 261127 R3): Previous, NN / total and Next, each one step like the arrow keys,
 *  over a progress line. */
export function PhoneNav({ n, total, first, last, onPrev, onNext }: PhoneNavProps) {
  const c = useContent().deck
  return (
    <nav className="phone-nav" aria-label={c.nav}>
      <span className="nav-track" aria-hidden="true">
        <i style={{ width: `${(n / total) * 100}%` }} />
      </span>
      <button type="button" className="deck-btn nav-btn" aria-label={c.prev} title={c.prev} disabled={first} onClick={onPrev}>
        <Chevron d={LEFT} />
      </button>
      <span className="nav-count">
        {pad2(n)} {c.of} {total}
      </span>
      <button type="button" className="deck-btn nav-btn" aria-label={c.next} title={c.next} disabled={last} onClick={onNext}>
        <Chevron d={RIGHT} />
      </button>
    </nav>
  )
}
