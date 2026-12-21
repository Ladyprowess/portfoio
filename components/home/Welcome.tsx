'use client'

import Glyph from '@/components/Glyph'
import Image from 'next/image'
import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { specialties } from '@/lib/specialties'

const filters = ['All work', ...Array.from(new Set(specialties.map(s => s.group)))]
const sizes = '(max-width: 1099px) 46vw, 23vw'

function Preview({ skill }: { skill: typeof specialties[number]['key'] }) {
  switch (skill) {
    case 'video': return <>
      <Image src="/films/bitterness-3.jpg" alt="" fill sizes={sizes} priority className="object-cover" />
      <Image src="/films/bitterness-5.jpg" alt="" fill sizes={sizes} className="alternate-shot object-cover" />
      <span className="film-play"><Glyph name="play" /></span>
    </>
    case 'writing': return <div className="relay-preview">
      <strong>Relay API</strong><span>Developer documentation</span>
      <code><b>POST</b> /v1/payments</code>
    </div>
    case 'prompts': return <>
      <Image src="/films/market.jpg" alt="" fill sizes={sizes} className="object-cover object-right" />
      <span className="prompt-overlay">Hold on the customer’s reaction.<i /></span>
    </>
    case 'automation': return <div className="tool-preview">
      <span><Glyph name="dot" /> <Glyph name="dot" /> <Glyph name="dot" /></span><code><b>$</b> python process-recordings.py</code>
      <span>Track sensitive text</span><span>Blur private details</span><span>Export video</span>
    </div>
    case 'business': return <div className="pay-preview">
      <Image src="/brands/kivorapay.png" width={135} height={36} alt="" />
      <span>Available balance<strong>245.80 USDT</strong></span>
      <small>Pay a bill　 Send　 Receive</small>
    </div>
    case 'web': return <Image src="/projects/chidexun.jpg" alt="" fill sizes={sizes} className="site-shot" />
    case 'education': return <Image src="/service-proof/web3-training.jpg" alt="" fill sizes={sizes} className="object-cover object-top" />
    case 'product': return <Image src="/service-proof/brand-case-giftvant.jpg" alt="" fill sizes={sizes} className="site-shot" />
  }
}

export default function Welcome() {
  const [filter, setFilter] = useState(filters[0])
  const reduce = useReducedMotion()
  const visible = specialties.filter(s => filter === filters[0] || s.group === filter)
  return <>
    <div className="portfolio-controls">
      <div role="group" aria-label="Filter projects by specialty">
        {filters.map(f => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}
      </div>
    </div>
    <nav className="project-gallery" aria-label="Browse my portfolio by specialty">
      {visible.map(item => <motion.a layout={!reduce} initial={false} transition={{duration:.35}} href={item.href} key={item.key}>
        <div className={'project-preview preview-' + item.key} aria-hidden="true"><Preview skill={item.key} /></div>
        <h2>{item.name}<span aria-hidden="true"><Glyph name="external" /></span></h2>
        <p>{item.description}</p>
      </motion.a>)}
    </nav>
  </>
}
