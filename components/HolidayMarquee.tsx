'use client'

import { useState, useEffect, Fragment } from 'react'
import './holiday.css'

const LINES = ['from Lady Prowess', 'Compliments of the season', 'Thank you for a wonderful year', 'Peace, joy and good work ahead']

function Star() {
  return <svg className="holiday-star" viewBox="-10 -10 20 20" aria-hidden="true">
    <path d="M0-9Q1-1 9 0Q1 1 0 9Q-1 1-9 0Q-1-1 0-9Z" />
  </svg>
}

export default function HolidayMarquee() {
  const [greeting, setGreeting] = useState('')
  useEffect(() => {
    const sync = () => setGreeting(document.documentElement.dataset.holiday ?? '')
    sync()
    window.addEventListener('holiday-change', sync)
    window.addEventListener('pageshow', sync)
    return () => {
      window.removeEventListener('holiday-change', sync)
      window.removeEventListener('pageshow', sync)
    }
  }, [])

  // One run of the ribbon: the greeting set large, then each line set small.
  const run = LINES.map((line) => <Fragment key={line}>
    <em>{greeting}</em><Star /><span>{line}</span><Star />
  </Fragment>)

  return <div className="holiday-space">
    {greeting && <aside className="holiday" aria-label="Holiday greeting">
      <p className="sr-only">{greeting} from Lady Prowess</p>
      <div className="holiday-track" aria-hidden="true">
        {[0, 1].map((half) => <div className="holiday-run" key={half}>{run}{run}</div>)}
      </div>
    </aside>}
  </div>
}
