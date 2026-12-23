'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import Footer from '@/components/Footer'
import Nav from '@/components/Nav'
import { testimonials } from '@/lib/home-content'
import { formats, samples, proof, approach, type Sample, type Thumb } from '@/lib/writing-samples'
import '../home/home.css'
import './samples.css'

const Arrow = () => <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
const Out = () => <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.2" /></svg>
const Play = () => <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="currentColor"><path d="M7 4v16l13-8z" /></svg>
const Up = () => <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M4 17 10 11l4 4 6-7M15 8h5v5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const isExternal = (href: string) => href.startsWith('http')

/** One preview style per kind of work, so every card reads as part of one set. */
function Preview({ t }: { t: Thumb }) {
  if (t.kind === 'browser') return <span className="wp-thumb is-browser">
    <span className="wp-browser">
      <span className="wp-browser-bar"><i /><i /><i /><em>{t.url}</em></span>
      <span className="wp-browser-shot"><Image src={t.src} alt="" fill sizes="(max-width: 700px) 80vw, (max-width: 1100px) 45vw, 520px" /></span>
    </span>
  </span>
  if (t.kind === 'phone') return <span className={`wp-thumb is-post${t.square ? ' is-square' : ''}`}>
    {t.back && <span className="wp-post back"><Image src={t.back} alt="" fill sizes="220px" /></span>}
    <span className="wp-post"><Image src={t.src} alt="" fill sizes="260px" />{t.video && <span className="wp-play"><Play /></span>}</span>
  </span>
  if (t.kind === 'type') return <span className={`wp-thumb is-type tone-${t.tone}`}>
    <span className="wp-type-card"><b>{t.heading}</b><span>Dritchwear · Week 1</span></span>
  </span>
  if (t.kind === 'email') return <span className="wp-thumb is-email" style={{ ['--tint' as string]: t.tint, ['--brand' as string]: t.color }}>
    <span className="wp-mail">
      <span className="wp-mail-bar"><i />Inbox</span>
      <span className="wp-mail-row"><b>{t.brand}</b><span>{t.subject}</span><em>{t.preview}</em></span>
      <span className="wp-mail-open">
        <span className="wp-mail-brand">{t.brand}</span>
        <span className="wp-doc-lines" aria-hidden="true"><i /><i style={{ width: '70%' }} /></span>
        <span className="wp-mail-btn" aria-hidden="true" />
      </span>
    </span>
  </span>
  return <span className="wp-thumb is-doc" style={t.tint ? { ['--tint' as string]: t.tint } : undefined}>
    <span className="wp-doc">
      <span className="wp-doc-mark"><i />{t.mark}</span>
      <b>{t.heading}</b>
      <span className="wp-doc-lines" aria-hidden="true"><i /><i /><i /><i style={{ width: '62%' }} /></span>
    </span>
  </span>
}

function Card({ s }: { s: Sample }) {
  const ext = isExternal(s.href)
  return <a href={s.href} className="wp-card" {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
    <Preview t={s.thumb} />
    <span className="wp-card-body">
      <span className="wp-client">
        <i aria-hidden="true">{s.client[0]}</i>
        <span>{s.client}<em>{s.industry}</em></span>
      </span>
      <b className="wp-title">{s.title}</b>
      <span className="wp-brief">{s.brief}</span>
      <span className="wp-role"><span>My role</span>{s.role}</span>
      {s.result && <span className="wp-result"><Up />{s.result}</span>}
      <span className="wp-cta">{s.cta} {ext ? <Out /> : <Arrow />}</span>
    </span>
  </a>
}

/** Highlights the format you are reading in the index bar. */
function useActiveSection() {
  const [active, setActive] = useState<string>(formats[0].key)
  useEffect(() => {
    const els = formats.map(f => document.getElementById(f.key)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(entries => {
      const seen = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (seen[0]) setActive(seen[0].target.id)
    }, { rootMargin: '-30% 0px -60% 0px' })
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [])
  return active
}

/** Wordmarks show as they are; brands whose logo is an app icon show the icon with their name. */
const LOGOS: { name: string; image: string; mark?: boolean }[] = [
  { name: 'zkSync', image: '/brands/zksync.png' },
  { name: 'txFusion', image: '/samples/marks/txfusion.png' },
  { name: 'Bullring Finance', image: '/brands/BF.svg' },
  { name: 'WriteTech Hub', image: '/brands/writechtechhub.webp' },
  { name: 'CoinTime', image: '/brands/cointime.png' },
  { name: 'CustomersChain', image: '/brands/customerschain.png' },
  { name: 'UEEx', image: '/brands/ueex.png' },
  { name: 'KivoraPay', image: '/brands/kivorapay.png' },
  { name: 'Cwallet', image: '/samples/marks/cwallet.png', mark: true },
  { name: 'UPay', image: '/brands/upay.jpeg', mark: true },
  { name: 'CCPayment', image: '/samples/marks/ccpayment.png', mark: true },
  { name: 'Dritchwear', image: '/brands/dritchwear-trim.png' },
]

export default function SamplesPage() {
  const active = useActiveSection()
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    // keep the active format visible in the index on small screens
    const link = bar.current?.querySelector<HTMLElement>(`[data-key="${active}"]`)
    const row = bar.current
    if (link && row) row.scrollTo({ left: link.offsetLeft - 20, behavior: reduced() ? 'instant' : 'smooth' })
  }, [active])

  return <>
    <Nav />
    <main className="st wp">
      <header className="wp-hero">
        <div className="wp-hero-copy">
          <p className="st-kicker st-rise"><i />Writing samples</p>
          <h1 className="st-rise" style={{ animationDelay: '.06s' }}>Writing that makes complex products <span>easy to understand, use and buy.</span></h1>
          <p className="wp-lede st-rise" style={{ animationDelay: '.12s' }}>I’m Peace, a technical writer and content strategist. I write documentation, website copy, campaigns, social content and articles for fintech, Web3, SaaS and B2B teams.</p>
          <div className="wp-actions st-rise" style={{ animationDelay: '.18s' }}>
            <a href="mailto:hello@ladyprowess.com?subject=Writing%20project" className="st-btn blue">Start a writing project <Arrow /></a>
            <a href="/recruiter" className="st-btn soft">View my CV</a>
          </div>
        </div>
        <aside className="wp-proof st-rise" style={{ animationDelay: '.22s' }} aria-label="Results">
          <p className="wp-proof-head">Results from the work below</p>
          <dl>
            {proof.map(p => <div key={p.where}><dt>{p.value}</dt><dd>{p.label}<span>{p.where}</span></dd></div>)}
          </dl>
          <p className="wp-open"><i />Taking new writing projects</p>
        </aside>
      </header>

      <section className="wp-logos" aria-label="Teams I have written for">
        <p>Written for teams at</p>
        <ul>{LOGOS.map(l => <li key={l.name} className={l.mark ? 'mark' : undefined}>
          {l.mark ? <><Image src={l.image} alt="" width={30} height={30} /><span>{l.name}</span></> : <Image src={l.image} alt={l.name} width={130} height={40} />}
        </li>)}</ul>
      </section>

      <nav className="wp-index" aria-label="Kinds of writing">
        <div className="wp-index-in" ref={bar}>
          {formats.map(f => <a key={f.key} data-key={f.key} href={`#${f.key}`} aria-current={active === f.key ? 'true' : undefined}>{f.name}</a>)}
        </div>
      </nav>

      {formats.map(f => {
        const list = samples.filter(s => s.format === f.key)
        return <section key={f.key} id={f.key} className="wp-format" aria-labelledby={`${f.key}-title`}>
          <div className="wp-format-head" data-reveal>
            <h2 id={`${f.key}-title`}>{f.name}. <span>{f.line}</span></h2>
            <p>{f.includes}.</p>
          </div>
          <div className={`wp-grid cols-${list.length === 4 || f.key === 'website' ? 2 : 3}`}>
            {list.map(s => <Card key={s.title} s={s} />)}
          </div>
        </section>
      })}

      <section id="testimonials" className="wp-words" aria-labelledby="wp-words-title">
        <div className="wp-format-head" data-reveal>
          <h2 id="wp-words-title">What clients say. <span>In their words.</span></h2>
        </div>
        <div className="wp-quotes">
          {testimonials.map((t, i) => <figure key={t.name} className={i === 0 ? 'lead' : ''} data-reveal>
            <blockquote>“{t.quote}”</blockquote>
            <figcaption><span aria-hidden="true">{t.name[0]}</span><b>{t.name}</b>{t.role}</figcaption>
          </figure>)}
        </div>
      </section>

      <section id="approach" className="wp-approach" aria-labelledby="wp-approach-title">
        <div className="wp-format-head" data-reveal>
          <h2 id="wp-approach-title">How I write. <span>The same care on every piece.</span></h2>
        </div>
        <ol>{approach.map(a => <li key={a.name} data-reveal><b>{a.name}</b><p>{a.body}</p></li>)}</ol>
      </section>

      <section className="st-contact" aria-labelledby="wp-contact">
        <div className="st-contact-card" data-reveal>
          <span className="st-contact-photo"><Image src="/personal photo/headshot6.png" alt="" fill sizes="120px" /></span>
          <h2 id="wp-contact">Have something that needs writing? <span>Let’s talk about it.</span></h2>
          <p className="wp-contact-line">Docs, website copy, content calendars, campaigns or articles. Tell me what you’re building and who it’s for.</p>
          <div className="st-mail"><a href="mailto:hello@ladyprowess.com?subject=Writing%20project">hello@ladyprowess.com</a></div>
        </div>
          </section>
    </main>
    <Footer />
  </>
}
