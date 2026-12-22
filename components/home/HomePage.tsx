'use client'

import Nav from '../Nav'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import IntroVideo, { openIntro } from './IntroVideo'
import { clients, testimonials, ventures } from '@/lib/home-content'
import './home.css'

const Arrow = () => <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
const Play = () => <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="currentColor"><path d="M7 4v16l13-8z" /></svg>

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Fades children up once they scroll into view. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.st [data-reveal]')
    if (reduced() || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return }
    els.forEach(e => e.classList.add('pending'))
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { rootMargin: '0px 0px -10% 0px' })
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [])
}

/* ───────── Hero ───────── */

function Chip({ src, video, alt, tilt }: { src: string; video?: string; alt: string; tilt: number }) {
  return <span className="st-chip" style={{ ['--t' as string]: `${tilt}deg` }}>
    {video
      ? <video src={video} poster={src} muted loop playsInline autoPlay preload="none" aria-label={alt} />
      : <Image src={src} alt={alt} width={160} height={100} />}
  </span>
}

const FAN = [
  { kind: 'img', src: '/service-proof/case-study-lbank.jpg', label: 'Writing & content', sub: 'Docs, B2B and blog content', href: '/work#writing', pos: 'top' },
  { kind: 'video', src: '/films/bitterness-1.jpg', video: '/films/bitterness-1-trailer.mp4', label: 'AI film', sub: 'Bitterness, episode 1', href: '/ai-video-producer' },
  { kind: 'me' },
  { kind: 'img', src: '/projects/chidexun.jpg', label: 'Website', sub: 'Chidexun Plumbing Supplies', href: '/work#websites', pos: 'top' },
  { kind: 'img', src: '/service-proof/web3-training.jpg', label: 'Training', sub: 'Digital skills and Web3', href: '/services#education' },
] as const

function Fan() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reduced()) return
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        // 0 while the fan sits low in the window, 1 once it reaches the upper third.
        const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.9)))
        el.style.setProperty('--open', String(p))
      })
    }
    on(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])
  return <div className="st-fan" ref={ref}>
    {FAN.map((c, i) => {
      const off = i - 2
      const style = { ['--i' as string]: off, ['--a' as string]: Math.abs(off) } as React.CSSProperties
      if (c.kind === 'me') return <div key="me" className="st-card me" style={style}>
        <Image src="/personal photo/headshot3.png" alt="Ngozi Peace Unegbu" fill priority sizes="(max-width: 700px) 70vw, 300px" />
        <button type="button" className="st-intro" onClick={openIntro}><span><Play /></span>Watch my intro</button>
      </div>
      return <a key={c.label} href={c.href} className="st-card" style={style}
        onPointerEnter={e => { if (reduced() || e.pointerType !== 'mouse') return; const v = e.currentTarget.querySelector('video'); v?.play().catch(() => {}) }}
        onPointerLeave={e => { const v = e.currentTarget.querySelector('video'); if (v) { v.pause(); v.currentTime = 0 } }}>
        <Image src={c.src} alt="" fill sizes="(max-width: 700px) 60vw, 260px" style={{ objectPosition: 'pos' in c && c.pos ? c.pos : 'center' }} />
        {'video' in c && <video src={c.video} muted loop playsInline preload="none" onPlaying={e => e.currentTarget.classList.add('is-playing')} onPause={e => e.currentTarget.classList.remove('is-playing')} />}
        <span className="st-card-tag"><b>{c.label}</b>{c.sub}</span>
      </a>
    })}
  </div>
}

function Hero() {
  return <header className="st-hero">
    <p className="st-hello st-rise">
      <span className="st-avatar"><Image src="/personal photo/headshot1.png" alt="" width={64} height={64} /></span>
      <span>Hi, I’m <b>Peace</b>. Lady Prowess to the internet.</span>
    </p>
    <h1 className="st-rise" style={{ animationDelay: '.08s' }}>
      I write <Chip src="/service-proof/case-study-ccpayment.jpg" alt="" tilt={-6} /> the docs,<br />
      build <Chip src="/projects/chidexun.jpg" alt="" tilt={5} /> the products
      <br /> and direct <Chip src="/films/bitterness-2.jpg" alt="" tilt={-4} /> the films.
    </h1>
    <p className="st-sub st-rise" style={{ animationDelay: '.16s' }}>I’m a technical writer, product builder and AI filmmaker. I help fintech, Web3, AI and B2B teams explain what they’ve built and create what they need next.</p>
    <div className="st-actions st-rise" style={{ animationDelay: '.24s' }}>
      <a href="#work" className="st-btn blue">See my work <Arrow /></a>
      <a href="#contact" className="st-btn soft">Get in touch</a>
      <span className="st-open"><i />Open to new projects</span>
    </div>
    <a className="st-recruiter" href="/recruiter">Recruiter view <Arrow /></a>
    <Fan />
  </header>
}

/* ───────── Logos + numbers ───────── */

function Logos() {
  const row = [...clients, ...clients]
  return <section className="st-logos" aria-label="Teams I have worked with">
    <p>I’ve worked with</p>
    <div className="st-marquee"><div className="st-track">
      {row.map((c, i) => <a key={i} href={c.href} target="_blank" rel="noopener noreferrer" title={`${c.name}: ${c.did}`} tabIndex={i >= clients.length ? -1 : undefined} aria-hidden={i >= clients.length || undefined}>
        <Image src={c.image} alt={c.name} width={140} height={44} />
      </a>)}
    </div></div>
  </section>
}

const STATS = [
  ['9+', 'years writing, building and teaching'],
  ['200+', 'trained in digital skills'],
  ['45%', 'fewer support issues'],
  [String(clients.length), 'client teams'],
  [String(ventures.length), 'ventures founded'],
]

function Numbers() {
  const row = [...STATS, ...STATS]
  return <section className="st-numbers" aria-label="In numbers">
    <div className="st-track slow">
      {row.map(([n, l], i) => <span key={i} aria-hidden={i >= STATS.length || undefined}><b>{n}</b> / {l}<i aria-hidden="true"><svg width="0.65em" height="0.65em" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M12 1v22M1 12h22M4 4l16 16M4 20 20 4" /></svg></i></span>)}
    </div>
  </section>
}

/* ───────── Chapters: one person, every craft ───────── */

const CRAFTS = [
  { key: 'writing', name: 'Writing & content', tone: 'paper', tags: ['Technical writing', 'B2B content', 'Blog & SEO articles', 'Case studies', 'Website copy'], title: 'Words that make complex products easy to understand.', body: 'Docs for zkSync and txFusion, B2B and crypto articles for LBank, CCPayment and UEEx, and blog posts, case studies and website copy for brands that need to be understood.', img: '/service-proof/case-study-lbank.jpg', href: '/writing-samples', cta: 'See my writing samples' },
  { key: 'film', name: 'AI films', tone: 'ink', tags: ['Scripts', 'AI prompts', 'Generation', 'Editing'], title: 'Stories, written and directed with AI.', body: 'I write the scripts and prompts, produce the footage and edit every cut, from The Akara Seller’s Crown to the Bitterness series.', img: '/films/bitterness-3.jpg', video: '/films/bitterness-3-trailer.mp4', href: '/ai-video-producer', cta: 'Watch the films' },
  { key: 'web', name: 'Websites', tone: 'blue', tags: ['Design', 'Custom code', 'WordPress'], title: 'Websites built around the people who use them.', body: 'Custom-coded sites like Chidexun, and WordPress builds for LWCommerce and BEGIN.', img: '/projects/chidexun.jpg', href: '/work#websites', cta: 'See the websites' },
  { key: 'marketing', name: 'Product marketing', tone: 'tint', tags: ['Positioning', 'Messaging', 'Launches'], title: 'Products that make sense to the people they’re for.', body: 'Positioning, case studies and launch content for fintech, payments and Web3 brands like Prospult and Giftvant.', img: '/service-proof/brand-case-prospult.jpg', href: '/work#marketing', cta: 'See the campaigns' },
  { key: 'training', name: 'AI & training', tone: 'navy', tags: ['AI workflows', 'Python', 'Workshops'], title: 'Teams that use AI with confidence.', body: 'I run AI workshops, teach Web3 and build Python tools that automate repetitive tasks.', img: '/service-proof/web3-training.jpg', href: '/services#education', cta: 'Train your team' },
]

/** A deck: each card pins in place, the next slides up over it, and the one
    underneath sinks back and dims. */
function Chapters() {
  const deck = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  useEffect(() => {
    const el = deck.current
    if (!el || reduced()) return
    const cards = Array.from(el.querySelectorAll<HTMLElement>('.st-craft'))
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        let current = 0
        cards.forEach((c, i) => {
          const next = cards[i + 1]
          if (!next) { c.style.setProperty('--p', '0'); return }
          const top = parseFloat(getComputedStyle(next).top) || 0
          const d = next.getBoundingClientRect().top - top
          const p = getComputedStyle(c).position === 'sticky' ? Math.min(1, Math.max(0, 1 - d / c.offsetHeight)) : 0
          // cards further down the stack sink a little more
          c.style.setProperty('--p', String(p))
          if (p > 0.5) current = i + 1
        })
        setActive(current)
      })
    }
    on(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])
  return <section id="work" className="st-chapters" aria-labelledby="work-title">
    <div className="st-head" data-reveal>
      <p className="st-kicker"><i />What I do</p>
      <h2 id="work-title">One person. <span>Every layer of the product.</span></h2>
    </div>
    <div className="st-deck" ref={deck}>
      {CRAFTS.map((c, i) => <article key={c.key} id={`craft-${c.key}`} className={`st-craft tone-${c.tone}`} style={{ ['--i' as string]: i }}
        onPointerEnter={e => { if (reduced() || e.pointerType !== 'mouse') return; const v = e.currentTarget.querySelector('video'); v?.play().catch(() => {}) }}
        onPointerLeave={e => { const v = e.currentTarget.querySelector('video'); if (v) { v.pause(); v.currentTime = 0 } }}>
        <div className="st-craft-copy">
          <div className="st-craft-top">
            <span className="st-craft-name">{c.name}</span>
            <span className="st-dots" aria-hidden="true">{CRAFTS.map((_, k) => <i key={k} className={k === active ? 'on' : ''} />)}</span>
          </div>
          <h3>{c.title}</h3>
          <p>{c.body}</p>
          <ul className="st-tags">{c.tags.map(t => <li key={t}>{t}</li>)}</ul>
          <a href={c.href} className="st-link">{c.cta} <Arrow /></a>
        </div>
        <a href={c.href} className="st-craft-media" tabIndex={-1} aria-hidden="true">
          <Image src={c.img} alt="" fill sizes="(max-width: 900px) 90vw, 55vw" />
          {c.video && <video src={c.video} muted loop playsInline preload="none" onPlaying={e => e.currentTarget.classList.add('is-playing')} onPause={e => e.currentTarget.classList.remove('is-playing')} />}
        </a>
      </article>)}
    </div>
  </section>
}

/* ───────── Story: words light up as you read ───────── */

const STORY = 'I started writing on my phone in 2016. I learned to code in a cyber café after customer support shifts, built a business, and turned every lesson into docs, products and films. Today I lead the product at KivoraPay and help teams make complex things simple.'

function Story() {
  const ref = useRef<HTMLParagraphElement>(null)
  const words = STORY.split(' ')
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced()) return
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35)))
        el.querySelectorAll('span').forEach((s, i) => s.classList.toggle('lit', i < p * words.length))
      })
    }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [words.length])
  return <section className="st-story" aria-labelledby="story-title">
    <div className="st-story-card">
      <p className="st-kicker" id="story-title"><i />My story</p>
      <p className="st-story-text" ref={ref}>
        <span className="sr-only">{STORY}</span>
        {words.map((w, i) => <span key={i} aria-hidden="true">{w} </span>)}
      </p>
      <div className="st-story-foot">
        <a href="/blog/from-a-phone-screen-to-a-movement" className="st-btn blue">Read the full story <Arrow /></a>
        <a href="/cv" className="st-btn soft">View my CV</a>
        <div className="st-years" aria-hidden="true"><span>2016</span><span>2018</span><span>2022</span><span className="now">Now</span></div>
      </div>
    </div>
  </section>
}

/* ───────── Kind words: a draggable row of notes ───────── */

function Words() {
  const row = useRef<HTMLDivElement>(null)
  const move = (direction: number) => {
    const el = row.current
    if (!el || el.children.length < 2) return
    const step = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left
    const end = el.scrollWidth - el.clientWidth
    const next = direction > 0 && el.scrollLeft >= end - 1 ? 0
      : direction < 0 && el.scrollLeft <= 1 ? end : el.scrollLeft + direction * step
    el.scrollTo({ left: next, behavior: reduced() ? 'instant' : 'smooth' })
  }
  return <section className="st-words" aria-labelledby="words-title">
    <div className="st-head row" data-reveal>
      <div>
        <p className="st-kicker"><i />Kind words</p>
        <h2 id="words-title">What it’s like <span>to work with me.</span></h2>
      </div>
      <div className="st-arrows">
        <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial"><Arrow /></button>
        <button type="button" onClick={() => move(1)} aria-label="Next testimonial"><Arrow /></button>
      </div>
    </div>
    <div className="st-notes" ref={row} tabIndex={0} role="group" aria-label="Testimonials"
      onKeyDown={e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          move(e.key === 'ArrowLeft' ? -1 : 1)
        }
      }}>
      {testimonials.map(t => <figure key={t.name} className="st-note">
        <figcaption>
          <span className="st-initial" aria-hidden="true">{t.name[0]}</span>
          <span><b>{t.name}</b>{t.role}</span>
        </figcaption>
        <blockquote>“{t.quote}”</blockquote>
      </figure>)}
    </div>
  </section>
}

/* ───────── Ventures as folders ───────── */

const FOLDERS = [
  { ...ventures[0], peek: ['/brands/kivorapay.png'], color: '#0E223C' },
  { ...ventures[1], peek: ['/service-proof/prowess-digital-solutions.png', '/service-proof/digital-library.png'], color: '#0E2A2C' },
  { ...ventures[2], peek: ['/service-proof/dritchwear.png', '/brands/dritchwear.png'], color: '#2A1E3D' },
]

function Folders() {
  return <section className="st-folders" aria-labelledby="folders-title">
    <div className="st-head" data-reveal>
      <p className="st-kicker"><i />Off the client clock</p>
      <h2 id="folders-title">Companies I built <span>and lead.</span></h2>
    </div>
    <div className="st-folder-row">
      {FOLDERS.map(f => <a key={f.name} href={f.href} target="_blank" rel="noopener noreferrer" className="st-folder" data-reveal style={{ ['--c' as string]: f.color }}>
        <span className="st-folder-back" aria-hidden="true" />
        <span className="st-folder-papers" aria-hidden="true">
          {f.peek.map((p, i) => <span key={p} className={p.includes('/brands/') ? 'logo' : ''} style={{ ['--k' as string]: i }}><Image src={p} alt="" fill sizes="240px" /></span>)}
        </span>
        <span className="st-folder-front"><b>{f.name}</b><span>{f.line}</span></span>
        <span className="st-folder-tag">{f.tag}</span>
      </a>)}
    </div>
  </section>
}

/* ───────── Contact ───────── */

function Contact() {
  const [copyStatus, setCopyStatus] = useState('')
  const timer = useRef<number>()
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = async () => {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText('hello@ladyprowess.com')
      setCopyStatus('Copied')
    } catch {
      setCopyStatus('Select the address to copy it manually.')
    }
    timer.current = window.setTimeout(() => setCopyStatus(''), 3000)
  }
  return <section id="contact" className="st-contact" aria-labelledby="contact-title">
    <div className="st-contact-card" data-reveal>
      <span className="st-contact-photo"><Image src="/personal photo/headshot6.png" alt="" fill sizes="120px" /></span>
      <h2 id="contact-title">Got something that’s hard to explain? <span>Let’s make it simple.</span></h2>
      <div className="st-mail">
        <a href="mailto:hello@ladyprowess.com">hello@ladyprowess.com</a>
        <button type="button" aria-label="Copy email address" onClick={copy}>{copyStatus === 'Copied' ? 'Copied' : 'Copy'}</button>
      </div>
      <p className="st-copy-status" role="status">{copyStatus === 'Copied' ? <span className="sr-only">Email address copied</span> : copyStatus}</p>
      <nav aria-label="More ways to reach me">
        <a href="https://www.linkedin.com/in/peace-ngozi-okafor" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://x.com/ladyprowess" target="_blank" rel="noopener noreferrer">X</a>
        <a href="/recruiter">Recruiter view</a>
        <a href="/work">All work</a>
        <a href="/media">Media</a>
        <a href="/awards">Awards</a>
        <a href="https://www.instagram.com/ladyprowess_" target="_blank" rel="noopener noreferrer">Instagram</a>
      </nav>
    </div>
    <footer className="st-foot"><span>© {new Date().getFullYear()} Lady Prowess</span><span>Ngozi Peace Unegbu</span></footer>
  </section>
}

export default function HomePage() {
  useReveal()
  return <>
    <Nav home />
    <main className="st" id="top">
      <Hero />
      <Logos />
      <Chapters />
      <Numbers />
      <Story />
      <Words />
      <Folders />
      <Contact />
    </main>
    <IntroVideo />
  </>
}
