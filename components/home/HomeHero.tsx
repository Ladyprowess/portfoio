'use client'

import Glyph from '@/components/Glyph'
import Image from 'next/image'
import { openIntro } from './IntroVideo'

const skills = ['AI Strategy', 'Technical Writing', 'Product & Web Builds', 'Support & Docs']

export default function HomeHero() {
  return <header className="portfolio-intro">
    <div className="intro-byline">Ngozi Peace Unegbu</div>
    <div className="intro-copy">
      <h1>I make complex products <span className="text-primary">easier to use.</span></h1>
      <p>I write clear docs, build websites and design AI workflows.</p>
      <ul aria-label="Core skills" className="intro-skills">
        {skills.map(skill => <li key={skill}>{skill}</li>)}
      </ul>
      <div className="intro-actions">
        <a href="/work">See my work <span aria-hidden="true"><Glyph name="right" /></span></a>
        <a href="#contact">Let’s work together</a>
      </div>
      <a className="intro-recruiter" href="/recruiter">Recruiter view <span aria-hidden="true"><Glyph name="external" /></span></a>
    </div>
    <button type="button" aria-label="Watch my video introduction" className="intro-portrait" onClick={openIntro}>
      <Image src="/personal photo/headshot3.png" alt="" fill priority sizes="(max-width: 800px) 64px, (max-width: 1800px) 34vw, 630px" />
      <span>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M6 3v18l15-9z" /></svg>
        <b>Watch intro</b>
      </span>
    </button>
  </header>
}
