'use client'

import { useState, useEffect } from 'react'
import './holiday.css'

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

  return <div className="holiday-space">
    {greeting && <aside className="holiday" aria-label="Holiday greeting">
      <span className="holiday-trim" aria-hidden="true" />
      <p>{greeting}<small>from Lady Prowess</small></p>
      <span className="holiday-trim" aria-hidden="true" />
    </aside>}
  </div>
}
