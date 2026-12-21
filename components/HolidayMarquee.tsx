'use client'

import { useState } from 'react'
import './holiday.css'

const greetings = [
  'Season’s Greetings',
  'Merry Christmas',
  'Happy Boxing Day',
  'Happy Holidays',
  'Happy New Year',
  'With love from Lady Prowess',
]

export default function HolidayMarquee() {
  const [paused, setPaused] = useState(false)
  return <aside className="holiday" aria-label="Holiday greetings" data-paused={paused}>
    <div className="holiday-window">
      <div className="holiday-track">
        {[0, 1].map(copy => <div key={copy} aria-hidden={copy === 1} className="holiday-set">
          {[0, 1, 2].map(repeat => <div key={repeat} aria-hidden={repeat !== 0} className="holiday-line">
            {greetings.map((text, index) => <span key={text} className={index === 1 || index === 2 ? 'holiday-december' : undefined}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                {index % 2 ? <path d="M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0Z" /> :
                  <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" d="M12 1v22M2.5 6.5l19 11M2.5 17.5l19-11M9 3l3 3 3-3M9 21l3-3 3 3M3 10l4-1-1-4M21 14l-4 1 1 4M6 19l1-4-4-1M18 5l-1 4 4 1" />}
              </svg>
              {text}
            </span>)}
          </div>)}
        </div>)}
      </div>
    </div>
    <button type="button" aria-label={paused ? 'Resume holiday greetings' : 'Pause holiday greetings'} onClick={() => setPaused(!paused)}>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d={paused ? 'M3 1l11 7-11 7z' : 'M3 2h3v12H3zM10 2h3v12h-3z'} />
      </svg>
    </button>
  </aside>
}
