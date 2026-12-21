'use client'

import { useRef, useState } from 'react'
import { testimonials } from '@/lib/home-content'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const start = useRef<{ x: number; y: number } | null>(null)
  const count = testimonials.length
  const go = (next: number) => setIndex((next + count) % count)

  return <section aria-labelledby="quotes-heading" aria-roledescription="carousel" className="home-quotes"
    onKeyDown={event => {
      if (event.altKey || event.metaKey || event.ctrlKey) return
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      go(index + (event.key === 'ArrowRight' ? 1 : -1))
    }}>
    <div className="quote-controls">
      <h2 id="quotes-heading">In their words</h2>
      <div role="group" aria-label="Choose a testimonial">
        <button type="button" onClick={() => go(index - 1)} aria-label="Previous testimonial">←</button>
        {testimonials.map((t, i) => <button type="button" key={t.name} aria-label={`Show testimonial from ${t.name}`}
          aria-pressed={index === i} onClick={() => go(i)}><span /></button>)}
        <button type="button" onClick={() => go(index + 1)} aria-label="Next testimonial">→</button>
      </div>
    </div>
    {/* All quotes occupy one grid cell so the tallest one reserves the space. */}
    <div className="quote-pages" aria-live="polite" aria-atomic="true"
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        start.current = { x: event.clientX, y: event.clientY }
      }}
      onPointerCancel={() => { start.current = null }}
      onPointerUp={event => {
        if (!start.current || !event.isPrimary) return
        const delta = event.clientX - start.current.x
        if (Math.abs(delta) > Math.max(48, Math.abs(event.clientY - start.current.y))) go(index + (delta < 0 ? 1 : -1))
        start.current = null
      }}>
      {testimonials.map((t, i) => <figure key={t.name} aria-hidden={i !== index}>
        <blockquote>“{t.quote}”</blockquote>
        <figcaption><strong>{t.name}</strong> <span>{t.role}</span></figcaption>
      </figure>)}
    </div>
  </section>
}
