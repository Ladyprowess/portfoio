'use client'

import { useState } from 'react'
import VideoShowcase from '@/components/work/VideoShowcase'

const categories = ['All work', 'Commercials & advertising', 'Presenters & explainers', 'Visual production']
const videos = [
  { category: 2, id: 'ai-4901', title: 'How we approach business problems', text: 'I paired a direct-to-camera AI presenter with timed captions for a business audience.' },
  { category: 1, id: 'ai-4950', title: 'A client needs a logo…', text: 'I built a short commercial around a designer and a client, using a video call to tell both sides of the story.' },
  { category: 1, id: 'ai-balance', title: 'Watching your balance', text: 'I framed the phone in close-up so the changing account balance drives the story.' },
  { category: 2, id: 'ai-payments', title: 'Payments, sorted', text: 'I used a presenter and on-screen captions to walk a business owner through customer payments.' },
  { category: 2, id: 'ai-bitcoin', title: 'Buying Bitcoin? Know this first', text: 'I produced a vertical presenter video for social feeds, with captions positioned below the speaker.' },
  { category: 2, id: 'ai-4903', title: 'The health of a business', text: 'I directed a conversational presenter and edited the delivery for a square social video.' },
  ...['Market overview', 'Account balance', 'Order size'].map((title,i) => ({
    category: 3, id: 'cc-' + (i + 1), title, text: 'Silent motion graphic · ' + (i === 1 ? '10' : '5') + ' seconds. I animated the product interface and typography for a 4:5 social post.',
  })),
].map(v => ({ ...v, src: '/videos/' + v.id + '.mp4', poster: (v.category === 3 ? '/films/' : '/videos/') + v.id + '.jpg' }))

export default function Commercial() {
  const [category, change] = useState(0)
  return <section id="commercial">
    <small className="eyebrow">Commercial work · Finished videos</small>
    <h2>Presenters & product stories</h2>
    <p className="intro">I write the scripts and AI prompts for my commercials and explainers. I plan each shot around the product, then edit the voiceover, motion and captions for the screen format.</p>
    <div className="formats" role="group" aria-label="Filter commercial work">
      {categories.map((label,i) => <button key={label} aria-pressed={i === category} onClick={() => change(i)}>{label}</button>)}
    </div>
    <VideoShowcase key={category} videos={videos.filter(v => !category || v.category === category)} />
  </section>
}
