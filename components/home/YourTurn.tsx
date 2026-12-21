'use client'

import posthog from 'posthog-js'
import { useEffect, useRef, useState } from 'react'
import { intents } from '@/lib/home-content'
import './contact.css'
import { CV_URL } from '@/lib/site'

const topics: Record<string, string> = {
  video: 'AI video', prompts: 'Prompt engineering', automation: 'Python automation',
  explain: 'Product marketing', docs: 'Technical writing', support: 'Customer support',
  site: 'Websites', learn: 'AI training', build: 'Business development',
}

export default function YourTurn({ intent }: { intent: string | null }) {
  const [message, setMessage] = useState('')
  const [name, setName] = useState('')
  const chosen = intents.find(i => i.key === intent)

  // If they said what brought them here, start the message for them. A new
  // choice replaces a suggestion, but never text they have typed themselves.
  const suggested = useRef('')
  useEffect(() => {
    if (!chosen) return
    if (!message.trim() || message === suggested.current) {
      suggested.current = `${chosen.label}. `
      setMessage(suggested.current)
    }
  }, [chosen]) // eslint-disable-line react-hooks/exhaustive-deps

  const ready = message.trim().length > 0
  const send = () => {
    if (!ready) return
    posthog.capture('home_message_sent', { intent })
    const subject = encodeURIComponent(`Hello from ${name.trim() || 'your website'}`)
    const body = encodeURIComponent(`Hi Ngozi,\n\n${message.trim()}\n\n${name.trim()}`)
    window.location.href = `mailto:hello@ladyprowess.com?subject=${subject}&body=${body}`
  }

  return <section id="contact" className="portfolio-contact" aria-labelledby="contact-heading">
    <div className="contact-inner">
      <div>
        <h2 id="contact-heading">What are you working on?</h2>
        <p>Tell me what you’re building and where you need help.</p>
        <a href="mailto:hello@ladyprowess.com">hello@ladyprowess.com</a>
        <a href={CV_URL}>View my résumé →</a>
      </div>
      <form onSubmit={e => { e.preventDefault(); send() }}>
        <fieldset>
          <legend>Add a starting point to your message</legend>
          <div className="contact-prompts">
            {intents.map(i => <button key={i.key} type="button" title={i.label} aria-controls="your-turn-message"
              onClick={() => setMessage(m => [m.trim(), i.label + '.'].filter(Boolean).join(' '))}>
              <span aria-hidden="true">+</span> {topics[i.key] ?? i.label}
            </button>)}
          </div>
        </fieldset>
        <label htmlFor="your-turn-message" className="sr-only">Your message</label>
        <textarea id="your-turn-message" value={message} onChange={e => setMessage(e.target.value)} rows={4} placeholder="Your message" />
        <div className="contact-send">
          <label htmlFor="your-turn-name" className="sr-only">Your name</label>
          <input id="your-turn-name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
          <button type="submit" disabled={!ready}>Open email draft →</button>
        </div>
        <small>Review and send your message in your email app.</small>
      </form>
    </div>
  </section>
}
