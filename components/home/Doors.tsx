'use client'

import Glyph from '@/components/Glyph'
import posthog from 'posthog-js'

const doors = [
  { href: '/work', title: 'Work', text: 'Selected projects', icon: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z' },
  { href: '/docs', title: 'Docs', text: 'API guides and references', icon: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14' },
  { href: '/recruiter', title: 'CV', text: 'Experience and skills', icon: 'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6' },
]

export default function Doors() {
  return <nav aria-label="Portfolio shortcuts" className="proof-routes">
    {doors.map(d => <a key={d.href} href={d.href} onClick={() => posthog.capture('home_door_clicked', { door: d.href })}>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"><path d={d.icon} /></svg>
      <span><strong>{d.title}</strong><small>{d.text}</small></span>
      <span aria-hidden="true"><Glyph name="right" /></span>
    </a>)}
  </nav>
}
