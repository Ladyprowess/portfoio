'use client'

import Image from 'next/image'
import { openIntro } from './IntroVideo'
import Welcome from './Welcome'
import './studio.css'

export default function HomeHero() {
  return <section id="top" className="portfolio-home">
    <header className="portfolio-intro">
      <button aria-label="Watch my video introduction" onClick={openIntro} className="intro-portrait">
        <Image src="/personal photo/headshot4.png" alt="" fill priority sizes="140px" className="object-cover object-[50%_30%]" />
        <span aria-hidden="true">▶</span>
      </button>
      <div>
        <h1>Ngozi Peace Unegbu<span className="text-primary">.</span></h1>
        <p>I build digital products, write documentation and produce AI films.<br className="hidden xl:block" /> I also teach teams how to use AI in their work.</p>
      </div>
      <div className="intro-actions">
        <button onClick={openIntro}>Watch intro</button>
        <a href="/recruiter">View CV ↗</a>
      </div>
    </header>
    <Welcome />
  </section>
}
