'use client'

import { useState, useEffect } from 'react'
import './holiday.css'

export default function HolidayMarquee() {
  const [paused, setPaused] = useState(false)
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
    {greeting && <aside className="holiday" aria-label="Holiday greeting" data-paused={paused}>
      <div className="holiday-window">
        <div className="holiday-track">
          {[0, 1].map(copy => <div key={copy} className="holiday-set" aria-hidden={copy === 1}>
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} aria-hidden={index !== 0}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" d="M12 1v22M2.5 6.5l19 11M2.5 17.5l19-11M9 3l3 3 3-3M9 21l3-3 3 3M3 10l4-1-1-4M21 14l-4 1 1 4M6 19l1-4-4-1M18 5l-1 4 4 1" />
                </svg>
                {greeting} from Lady Prowess
              </span>
            ))}
          </div>)}
        </div>
      </div>
      <button type="button" aria-label={paused ? 'Resume holiday greetings' : 'Pause holiday greetings'} onClick={() => setPaused(!paused)}>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d={paused ? 'M3 1l11 7-11 7z' : 'M3 2h3v12H3zM10 2h3v12h-3z'} />
        </svg>
      </button>
    </aside>}
  </div>
}
