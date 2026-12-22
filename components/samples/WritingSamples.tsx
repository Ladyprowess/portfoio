'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import Nav from '@/components/Nav'
import { clients } from '@/lib/home-content'
import { caseStudies } from '@/lib/work-content'
import {
  sampleTypes, socialBrands, ccCampaigns, campaignBrief, campaignPosts, websiteCopy, articleGroups, moreArchives, ccBlog, scripts, productCopy,
  type SampleKey, type SocialPost, type CampaignPost,
} from '@/lib/writing-samples'
import '../home/home.css'
import './samples.css'

const Arrow = () => <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
const Out = () => <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
const Play = () => <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="currentColor"><path d="M7 4v16l13-8z" /></svg>
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const hoverPlay = {
  onPointerEnter: (e: React.PointerEvent<HTMLElement>) => { if (reduced() || e.pointerType !== 'mouse') return; e.currentTarget.querySelector('video')?.play().catch(() => {}) },
  onPointerLeave: (e: React.PointerEvent<HTMLElement>) => { const v = e.currentTarget.querySelector('video'); if (v) { v.pause(); v.currentTime = 0 } },
}
const showWhenPlaying = {
  onPlaying: (e: React.SyntheticEvent<HTMLVideoElement>) => e.currentTarget.classList.add('is-playing'),
  onPause: (e: React.SyntheticEvent<HTMLVideoElement>) => e.currentTarget.classList.remove('is-playing'),
}

/** Fades sections up once they scroll into view. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.ws [data-reveal]:not(.in)')
    if (reduced() || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return }
    els.forEach(e => e.classList.add('pending'))
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { rootMargin: '0px 0px -8% 0px' })
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [])
}

/** Picks the option named in the address (#customerschain), so a client link can open on one brand. */
function useHashChoice(keys: string[]) {
  const [choice, setChoice] = useState(keys[0])
  useEffect(() => {
    const h = window.location.hash.slice(1)
    if (keys.includes(h)) setChoice(h)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (k: string) => { setChoice(k); history.replaceState(null, '', `#${k}`) }
  return [choice, pick] as const
}

/* ───────── Shared pieces ───────── */

function CopyLink({ path }: { path: string }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.origin + path + window.location.hash); setDone(true); setTimeout(() => setDone(false), 1800) } catch { /* the address bar still works */ }
  }
  return <button type="button" onClick={copy} className="st-btn soft">
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
    <span aria-live="polite">{done ? 'Link copied' : 'Copy link to send'}</span>
  </button>
}

function Chip({ src, tilt }: { src: string; tilt: number }) {
  return <span className="st-chip" style={{ ['--t' as string]: `${tilt}deg` }}><Image src={src} alt="" width={160} height={100} /></span>
}

/** The five kinds of writing, always one tap away. */
function TypeBar({ active }: { active?: SampleKey }) {
  return <nav className="ws-bar" aria-label="Writing samples">
    <div className="ws-bar-in">
      <Link href="/writing-samples" aria-current={!active ? 'page' : undefined}>Overview</Link>
      {sampleTypes.map(t => <Link key={t.key} href={`/writing-samples/${t.key}`} aria-current={t.key === active ? 'page' : undefined}>{t.label}</Link>)}
    </div>
  </nav>
}

const CHIPS: Record<SampleKey, [string, string, string]> = {
  'social-media-content': ['/samples/customerschain/w1d4.jpg', '/samples/social/usdt-slide-1.jpg', '/samples/customerschain/w3d6.jpg'],
  'social-media-campaign': ['/samples/customerschain/w2d3.jpg', '/samples/customerschain/pinned-3.jpg', '/service-proof/dritchwear.png'],
  'website-copy': ['/projects/chidexun.jpg', '/service-proof/prowess-digital-solutions.png', '/samples/web/kivorapay.jpg'],
  'seo-articles': ['/service-proof/case-study-ueex.jpg', '/samples/customerschain/blog-usa.jpg', '/service-proof/case-study-writetechhub.jpg'],
  'marketing-copy': ['/service-proof/brand-case-prospult.jpg', '/service-proof/brand-case-giftvant.jpg', '/samples/customerschain/w2d5.jpg'],
}

/** Each page's headline: dark first words, grey second half, pictures inside. */
const HEADS: Record<SampleKey, [string, string, string]> = {
  'social-media-content': ['Posts people', 'stop', 'scrolling for.'],
  'social-media-campaign': ['One idea,', 'carried', 'all the way through.'],
  'website-copy': ['Words that', 'turn visitors', 'into customers.'],
  'seo-articles': ['Articles that', 'rank', 'and get read.'],
  'marketing-copy': ['Copy that', 'explains', 'and sells.'],
}

function Shell({ active, children }: { active?: SampleKey; children: ReactNode }) {
  useReveal()
  const t = sampleTypes.find(x => x.key === active)
  const path = active ? `/writing-samples/${active}` : '/writing-samples'
  const chips = active ? CHIPS[active] : ['/samples/customerschain/w1d1.jpg', '/projects/chidexun.jpg', '/service-proof/case-study-lbank.jpg']
  const head = active ? HEADS[active] : null
  return <>
    <Nav />
    <main className="st ws">
      <header className="ws-hero">
        <p className="st-kicker st-rise"><i />{t ? `Writing samples · ${t.label}` : 'Writing samples'}</p>
        {head
          ? <h1 className="st-rise" style={{ animationDelay: '.06s' }}>{head[0]} <Chip src={chips[0]} tilt={-6} /> <span>{head[1]}</span> <Chip src={chips[1]} tilt={5} /><br /><span>{head[2]}</span> <Chip src={chips[2]} tilt={-4} /></h1>
          : <h1 className="st-rise" style={{ animationDelay: '.06s' }}>I write the <Chip src={chips[0]} tilt={-6} /> posts, <span>the</span> <Chip src={chips[1]} tilt={5} /> <span>websites</span><br /><span>and the</span> <Chip src={chips[2]} tilt={-4} /> <span>articles.</span></h1>}
        <p className="st-sub st-rise" style={{ animationDelay: '.12s' }}>
          {t ? t.intro : 'Social calendars, campaigns, website copy, SEO articles and product copy for crypto desks, payment apps, exchanges, B2B platforms and the businesses I run. Every page has its own link, so you can send someone straight to what they need.'}
        </p>
        <div className="st-actions st-rise" style={{ animationDelay: '.18s' }}>
          <CopyLink path={path} />
          <a href="mailto:hello@ladyprowess.com" className="st-btn blue">Hire me to write yours <Arrow /></a>
        </div>
      </header>
      <TypeBar active={active} />
      {children}
      {active && <NextSample active={active} />}
      <Contact />
    </main>
  </>
}

function NextSample({ active }: { active: SampleKey }) {
  const i = sampleTypes.findIndex(t => t.key === active)
  const next = sampleTypes[(i + 1) % sampleTypes.length]
  return <section className="ws-next" data-reveal>
    <Link href={`/writing-samples/${next.key}`}>
      <span className="st-kicker"><i />Next</span>
      <b>{next.label}</b>
      <span className="ws-next-sub">{next.summary} <Arrow /></span>
    </Link>
  </section>
}

function Contact() {
  return <section className="st-contact" aria-labelledby="ws-contact">
    <div className="st-contact-card" data-reveal>
      <span className="st-contact-photo"><Image src="/personal photo/headshot6.png" alt="" fill sizes="120px" /></span>
      <h2 id="ws-contact">Need words that work this hard? <span>Let’s write yours.</span></h2>
      <div className="st-mail"><a href="mailto:hello@ladyprowess.com">hello@ladyprowess.com</a></div>
      <nav aria-label="More of my work" style={{ marginTop: 30 }}>
        <a href="/">Home</a><a href="/work">All work</a><a href="/recruiter">CV</a>
        <a href="https://www.linkedin.com/in/peace-ngozi-okafor" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </nav>
    </div>
    <footer className="st-foot"><span>© {new Date().getFullYear()} Lady Prowess</span><span>Ngozi Peace Unegbu</span></footer>
  </section>
}

/** A swipeable row with arrows. */
function Rail({ label, children, wide }: { label: string; children: ReactNode; wide?: boolean }) {
  const row = useRef<HTMLDivElement>(null)
  const move = (d: number) => {
    const el = row.current
    if (!el) return
    el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: reduced() ? 'instant' : 'smooth' })
  }
  return <div className="ws-rail-wrap">
    <div className="st-arrows ws-rail-arrows">
      <button type="button" onClick={() => move(-1)} aria-label={`Scroll ${label} back`}><Arrow /></button>
      <button type="button" onClick={() => move(1)} aria-label={`Scroll ${label} forward`}><Arrow /></button>
    </div>
    <div className={`ws-rail${wide ? ' wide' : ''}`} ref={row} role="group" aria-label={label} tabIndex={0}
      onKeyDown={e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); move(e.key === 'ArrowLeft' ? -1 : 1) } }}>
      {children}
    </div>
  </div>
}

type Media = SocialPost['media'] | { kind: 'video' | 'image'; src: string; poster?: string }

function Thumb({ media, sizes = '320px' }: { media: Media; sizes?: string }) {
  if (media.kind === 'carousel') return <><Image src={media.slides[0]} alt="" fill sizes={sizes} /><span className="ws-badge">Carousel</span></>
  if (media.kind === 'image') return <Image src={media.src} alt="" fill sizes={sizes} />
  return <>
    <Image src={('poster' in media && media.poster) || media.src} alt="" fill sizes={sizes} />
    <video src={media.src} muted loop playsInline preload="none" {...showWhenPlaying} />
    <span className="ws-play" aria-hidden="true"><Play /></span>
  </>
}

function FullMedia({ media, title }: { media: Media; title: string }) {
  const [slide, setSlide] = useState(0)
  if (media.kind !== 'carousel') return media.kind === 'video'
    ? <video src={media.src} poster={'poster' in media ? media.poster : undefined} controls autoPlay playsInline className="ws-full" aria-label={title} />
    : <Image src={media.src} alt={title} width={1080} height={1350} className="ws-full" />
  return <div className="ws-slides">
    <Image src={media.slides[slide]} alt={`${title}, slide ${slide + 1}`} width={1080} height={1080} className="ws-full" />
    <div className="ws-slide-nav">
      {media.slides.map((_, i) => <button key={i} type="button" className={i === slide ? 'on' : ''} onClick={() => setSlide(i)} aria-label={`Show slide ${i + 1}`} />)}
    </div>
  </div>
}

type Open = { media?: Media; tone?: string; headline?: string; brand: string; meta: string; title: string; caption: string; extra?: { label: string; text: string }; cta?: string }

/** The post at full size, with its caption beside it. */
function Viewer({ open, onClose }: { open: Open | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return <dialog ref={ref} className="ws-viewer" onClose={onClose} onClick={e => { if (e.target === e.currentTarget) onClose() }} aria-label={open?.title}>
    {open && <div className="ws-viewer-in">
      <div className="ws-viewer-media">
        {open.media ? <FullMedia media={open.media} title={open.title} /> : <div className={`ws-type tone-${open.tone}`}><b>{open.headline}</b><span>Dritchwear</span></div>}
      </div>
      <div className="ws-viewer-copy">
        <button type="button" className="ws-close" onClick={onClose} aria-label="Close">×</button>
        <p className="ws-meta">{open.brand} · {open.meta}</p>
        <h3>{open.title}</h3>
        <p className="ws-caption">{open.caption}</p>
        {open.cta && <p className="ws-cta">{open.cta}</p>}
        {open.extra && <details className="ws-extra" open={open.extra.label !== 'Voiceover script'}><summary>{open.extra.label}</summary><p>{open.extra.text}</p></details>}
      </div>
    </div>}
  </dialog>
}

/* ───────── Hub ───────── */

const LOGOS = [
  ...clients.map(c => ({ name: c.name, image: c.image })),
  { name: 'KivoraPay', image: '/brands/kivorapay.png' },
  { name: 'Prowess Digital Solutions', image: '/brands/pds.png' },
  { name: 'Dritchwear', image: '/brands/dritchwear.png' },
  { name: 'CCPayment', image: '/brands/ccpayment.jpg' },
]

const HUB: { key: SampleKey; tone: string; pics: string[] }[] = [
  { key: 'social-media-content', tone: 'paper', pics: ['/samples/customerschain/w1d5.jpg', '/samples/social/usdt-slide-2.jpg', '/samples/customerschain/w3d3.jpg'] },
  { key: 'social-media-campaign', tone: 'ink', pics: ['/samples/customerschain/w2d4.jpg', '/samples/customerschain/pinned-1.jpg', '/samples/customerschain/teaser-poster.jpg'] },
  { key: 'website-copy', tone: 'blue', pics: ['/projects/chidexun.jpg', '/service-proof/dritchwear.png', '/service-proof/prowess-digital-solutions.png'] },
  { key: 'seo-articles', tone: 'tint', pics: ['/service-proof/case-study-upay.jpg', '/samples/customerschain/blog-usa.jpg', '/service-proof/case-study-lbank.jpg'] },
  { key: 'marketing-copy', tone: 'navy', pics: ['/service-proof/brand-case-three-movers.jpg', '/service-proof/brand-case-solevant.jpg', '/service-proof/brand-case-upay.jpg'] },
]

function useDeck(ref: React.RefObject<HTMLDivElement>) {
  useEffect(() => {
    const el = ref.current
    if (!el || reduced()) return
    const cards = Array.from(el.querySelectorAll<HTMLElement>('.st-craft'))
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => cards.forEach((c, i) => {
        const next = cards[i + 1]
        if (!next) return
        const top = parseFloat(getComputedStyle(next).top) || 0
        const d = next.getBoundingClientRect().top - top
        const p = getComputedStyle(c).position === 'sticky' ? Math.min(1, Math.max(0, 1 - d / c.offsetHeight)) : 0
        c.style.setProperty('--p', String(p))
      }))
    }
    on(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [ref])
}

export function SamplesHub() {
  const deck = useRef<HTMLDivElement>(null)
  useDeck(deck)
  const row = [...LOGOS, ...LOGOS]
  return <Shell>
    <section className="st-logos" aria-label="Brands I have written for">
      <p>Written for</p>
      <div className="st-marquee"><div className="st-track">
        {row.map((c, i) => <span key={i} className="ws-logo" aria-hidden={i >= LOGOS.length || undefined}><Image src={c.image} alt={i >= LOGOS.length ? '' : c.name} width={140} height={44} /></span>)}
      </div></div>
    </section>
    <section className="st-chapters ws-types" aria-label="Kinds of writing">
      <div className="st-deck" ref={deck}>
        {HUB.map((h, i) => {
          const t = sampleTypes.find(x => x.key === h.key)!
          return <article key={h.key} className={`st-craft tone-${h.tone}`} style={{ ['--i' as string]: i }}>
            <div className="st-craft-copy">
              <div className="st-craft-top"><span className="st-craft-name">{t.label}</span></div>
              <h3>{t.title}</h3>
              <p>{t.summary}</p>
              <p className="ws-for">For {t.brands.slice(0, -1).join(', ')}{t.brands.length > 1 ? ' and ' : ''}{t.brands[t.brands.length - 1]}.</p>
              <Link href={`/writing-samples/${h.key}`} className="st-link">Open the samples <Arrow /></Link>
            </div>
            <Link href={`/writing-samples/${h.key}`} className="ws-collage" tabIndex={-1} aria-hidden="true">
              {h.pics.map((p, k) => <span key={p} style={{ ['--k' as string]: k - 1 }}><Image src={p} alt="" fill sizes="(max-width: 900px) 40vw, 240px" /></span>)}
            </Link>
          </article>
        })}
      </div>
    </section>
  </Shell>
}

/* ───────── Social media content ───────── */

function PostCard({ post, brand, onOpen }: { post: SocialPost; brand: string; onOpen: (o: Open) => void }) {
  return <button type="button" className="ws-post" {...hoverPlay}
    onClick={() => onOpen({ media: post.media, brand, meta: `${post.day} · ${post.format}`, title: post.title, caption: post.caption, extra: post.extra })}>
    <span className="ws-post-media"><Thumb media={post.media} /></span>
    <span className="ws-post-day">{post.day} <i>{post.format}</i></span>
    <b>{post.title}</b>
    <span className="ws-post-cap">{post.caption}</span>
    <span className="ws-post-more">Read the caption <Arrow /></span>
  </button>
}

export function SocialContent() {
  const [brandKey, pickBrand] = useHashChoice(socialBrands.map(b => b.key))
  const brand = socialBrands.find(b => b.key === brandKey)!
  const [week, setWeek] = useState(0)
  const [open, setOpen] = useState<Open | null>(null)
  useEffect(() => setWeek(0), [brandKey])
  const w = brand.weeks[Math.min(week, brand.weeks.length - 1)]
  return <Shell active="social-media-content">
    <section className="ws-section">
      <div className="ws-brands" role="tablist" aria-label="Brand">
        {socialBrands.map(b => <button key={b.key} role="tab" aria-selected={b.key === brandKey} type="button" onClick={() => pickBrand(b.key)}>
          <span className="ws-brand-logo"><Image src={b.logo} alt="" width={44} height={44} /></span>
          <span><b>{b.name}</b><i>{b.role}</i></span>
        </button>)}
      </div>
      <div className="ws-brand-intro" key={brand.key}>
        <p>{brand.about}</p>
        <a href={brand.url} target="_blank" rel="noopener noreferrer" className="st-link">{brand.url.replace('https://', '')} <Out /></a>
      </div>
      {brand.weeks.length > 1 && <div className="ws-weeks" role="tablist" aria-label="Week">
        {brand.weeks.map((x, i) => <button key={x.label} role="tab" type="button" aria-selected={i === week} onClick={() => setWeek(i)}><b>{x.label}</b><span>{x.theme}</span></button>)}
      </div>}
      <Rail label={`${brand.name}, ${w.label}`} key={brand.key + week}>
        {w.posts.map(p => <PostCard key={p.day + p.title} post={p} brand={brand.name} onOpen={setOpen} />)}
      </Rail>
    </section>
    <Viewer open={open} onClose={() => setOpen(null)} />
  </Shell>
}

/* ───────── Campaigns ───────── */

export function SocialCampaign() {
  const [open, setOpen] = useState<Open | null>(null)
  return <Shell active="social-media-campaign">
    {ccCampaigns.map(c => <section key={c.key} id={c.key} className="ws-section ws-campaign">
      <div className="ws-camp-head" data-reveal>
        <p className="ws-meta"><Image src={c.logo} alt="" width={28} height={28} /> {c.brand} · {c.when}</p>
        <h2>{c.name}</h2>
        <p className="ws-idea">{c.idea}</p>
        <p className="ws-ask"><span>The ask</span>{c.ask}</p>
      </div>
      <Rail label={c.name}>
        {c.pieces.map((p, i) => {
          const wide = p.media.src.includes('cover') || p.media.src.includes('blog')
          return <button key={i} type="button" className={`ws-post${wide ? ' wide' : ''}`} {...hoverPlay}
            onClick={() => setOpen({ media: p.media, brand: c.brand, meta: p.label, title: p.note, caption: p.caption || c.idea })}>
            <span className="ws-post-media"><Thumb media={p.media} /></span>
            <span className="ws-post-day">{p.label}</span>
            <b>{p.note}</b>
            {p.caption && <span className="ws-post-cap">{p.caption}</span>}
          </button>
        })}
      </Rail>
      {c.script && <details className="ws-script-fold"><summary>Read the voiceover script</summary><pre>{c.script}</pre></details>}
    </section>)}

    <section id="dritchwear" className="ws-section ws-campaign">
      <div className="ws-camp-head" data-reveal>
        <p className="ws-meta"><Image src="/brands/dritchwear.png" alt="" width={28} height={28} /> {campaignBrief.brand} · Two-week plan</p>
        <h2>{campaignBrief.name}</h2>
        <p className="ws-idea"><span className="ws-quiet">{campaignBrief.insight}</span> {campaignBrief.idea}</p>
        <p className="ws-ask"><span>The ask</span>{campaignBrief.objective}</p>
      </div>
      <div className="ws-brief" data-reveal>
        <div><span>Who it’s for</span><p>{campaignBrief.audience.join(' · ')}</p></div>
        <div><span>Proof it leans on</span><p>{campaignBrief.proof.join(' · ')}</p></div>
        <div><span>How it’s measured</span><p>{campaignBrief.measure.join(' · ')}</p></div>
      </div>
      <Rail label="Dritchwear campaign posts">
        {campaignPosts.map((p: CampaignPost) => <button key={p.day} type="button" className="ws-post"
          onClick={() => setOpen({ tone: p.tone, headline: p.headline, brand: 'Dritchwear', meta: `${p.day} · ${p.channel} · ${p.format}`, title: p.headline, caption: p.caption, cta: p.cta })}>
          <span className={`ws-post-media ws-type tone-${p.tone}`}><b>{p.headline}</b><span>Dritchwear</span></span>
          <span className="ws-post-day">{p.day} <i>{p.format}</i></span>
          <b>{p.phase}</b>
          <span className="ws-post-cap">{p.caption}</span>
        </button>)}
      </Rail>
    </section>
    <Viewer open={open} onClose={() => setOpen(null)} />
  </Shell>
}

/* ───────── Website copy ───────── */

const SITE_ORDER = ['chidexun', 'dritchwear', 'prowess', 'kivorapay']
const sites = [...websiteCopy].sort((a, b) => SITE_ORDER.indexOf(a.key) - SITE_ORDER.indexOf(b.key))

export function WebsiteCopy() {
  const [key, pick] = useHashChoice(sites.map(s => s.key))
  const site = sites.find(s => s.key === key)!
  return <Shell active="website-copy">
    <section className="ws-section">
      <div className="ws-sites" role="tablist" aria-label="Website">
        {sites.map(s => <button key={s.key} type="button" role="tab" aria-selected={s.key === key} onClick={() => pick(s.key)}>{s.name}</button>)}
      </div>
      <div className="ws-site" key={site.key}>
        <div className="ws-site-shot">
          <div className="ws-browser"><span /><span /><span /><em>{site.url.replace('https://', '')}</em></div>
          <div className="ws-site-img"><Image src={site.image} alt={`${site.name} homepage`} fill sizes="(max-width: 900px) 92vw, 46vw" /></div>
          <a href={site.url} target="_blank" rel="noopener noreferrer" className="st-link">Visit the live site <Out /></a>
        </div>
        <div className="ws-site-copy">
          <p className="ws-reader"><span>Written for</span>{site.reader}</p>
          <p className="ws-reader"><span>Voice</span>{site.voice}</p>
          {site.blocks.map(b => <div key={b.label} className="ws-block">
            <span className="ws-block-label">{b.label}</span>
            <p className="ws-block-lead">{b.lines[0]}</p>
            {b.lines.slice(1).map((l, i) => {
              const [k, ...rest] = l.split(': ')
              return rest.length ? <p key={i}><b>{k}:</b> {rest.join(': ')}</p> : <p key={i}>{l}</p>
            })}
          </div>)}
        </div>
      </div>
    </section>
  </Shell>
}

/* ───────── SEO articles ───────── */

const OUTLET_LOGO: Record<string, string> = {
  UEEx: '/brands/ueex.png', UPay: '/brands/upay.jpeg', LBank: '/service-proof/case-study-lbank.jpg',
  'WriteTech Hub': '/brands/writechtechhub.webp', 'DEV Community': '/service-proof/case-study-devto.jpg',
}

export function SeoArticles() {
  return <Shell active="seo-articles">
    <section className="ws-section">
      {articleGroups.map(g => <div key={g.outlet} className="ws-outlet" data-reveal>
        <div className="ws-outlet-head">
          <span className="ws-brand-logo"><Image src={OUTLET_LOGO[g.outlet] || '/brands/ueex.png'} alt="" width={52} height={52} /></span>
          <div><h2>{g.outlet}</h2><p>{g.about}</p></div>
          <a href={g.author} target="_blank" rel="noopener noreferrer" className="st-link">All my {g.outlet} articles <Out /></a>
        </div>
        <ul>
          {g.articles.map(a => <li key={a.url}><a href={a.url} target="_blank" rel="noopener noreferrer"><span>{a.title}</span><Arrow /></a></li>)}
        </ul>
      </div>)}

      <div className="ws-outlet" data-reveal>
        <div className="ws-outlet-head">
          <span className="ws-brand-logo"><Image src="/brands/customerschain.png" alt="" width={52} height={52} /></span>
          <div><h2>CustomersChain</h2><p>Blog features for a US crypto OTC desk, written through Point22.</p></div>
          <a href="https://customerschain.com/blog" target="_blank" rel="noopener noreferrer" className="st-link">Read the blog <Out /></a>
        </div>
        <div className="ws-features">
          {ccBlog.map(b => <a key={b.title} href="https://customerschain.com/blog" target="_blank" rel="noopener noreferrer">
            <span><Image src={b.image} alt="" fill sizes="(max-width: 700px) 90vw, 45vw" /></span><b>{b.title}</b>
          </a>)}
        </div>
      </div>

      <div className="ws-archives" data-reveal>
        <p className="st-kicker"><i />More blogs I’ve written for</p>
        <div className="ws-archive-row">
          {moreArchives.filter(a => a.outlet !== 'CustomersChain').map(a => <a key={a.outlet} href={a.url} target="_blank" rel="noopener noreferrer">
            <span className="ws-brand-logo"><Image src={a.logo} alt="" width={44} height={44} /></span>
            <span><b>{a.outlet} <Out /></b><i>{a.about}</i></span>
          </a>)}
        </div>
      </div>
    </section>
  </Shell>
}

/* ───────── Product & marketing copy ───────── */

export function MarketingCopy() {
  const [s, setS] = useState(0)
  const script = scripts[s]
  return <Shell active="marketing-copy">
    <section className="ws-section">
      <div className="ws-sub-head" data-reveal><p className="st-kicker"><i />Brand case studies</p><h2>Every brand, <span>its own story.</span></h2></div>
      <Rail label="Brand case studies" wide>
        {caseStudies.map(c => <a key={c.name} href={c.href} target="_blank" rel="noopener noreferrer" className="ws-post wide">
          <span className="ws-post-media"><Image src={c.image} alt="" fill sizes="(max-width: 700px) 80vw, 420px" /></span>
          <span className="ws-post-day">Case study</span>
          <b>{c.name} <Out /></b>
          <span className="ws-post-cap">{c.desc}</span>
        </a>)}
      </Rail>
    </section>

    <section className="ws-section">
      <div className="ws-sub-head" data-reveal><p className="st-kicker"><i />Scripts</p><h2>Ads and videos, <span>written to be heard.</span></h2></div>
      <div className="ws-sites" role="tablist" aria-label="Script">
        {scripts.map((x, i) => <button key={x.name} type="button" role="tab" aria-selected={i === s} onClick={() => setS(i)}>{x.name}</button>)}
      </div>
      <div className="ws-script" key={s}>
        <div className="ws-script-side">
          <p className="ws-meta">{script.brand} · {script.length}</p>
          <p className="ws-idea">{script.brief}</p>
        </div>
        <dl>
          {script.lines.map(([who, line], i) => <div key={i}><dt>{who}</dt><dd>{line}</dd></div>)}
        </dl>
      </div>
    </section>

    <section className="ws-section">
      <div className="ws-sub-head" data-reveal><p className="st-kicker"><i />Product copy</p><h2>Small lines <span>that do big jobs.</span></h2></div>
      <div className="ws-product">
        {productCopy.map(p => <div key={p.product} data-reveal>
          <p className="ws-meta">{p.product}</p>
          {p.items.map(it => <p key={it.title} className="ws-product-line"><b>{it.title}</b>{it.body}</p>)}
        </div>)}
      </div>
    </section>
  </Shell>
}
