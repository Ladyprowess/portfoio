'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import Footer from '@/components/Footer'
import Nav from '@/components/Nav'
import {
  sampleTypes, socialBrands, ccCampaigns, campaignBrief, campaignPosts, websiteCopy, scripts, productCopy, emailSequences,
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

/** Who each sheet was written for, shown in the header like a case-study brief. */
const BRIEF: Record<SampleKey, [string, string][]> = {
  'social-media-content': [['Clients', 'CustomersChain · KivoraPay'], ['Industry', 'Crypto trading · Fintech'], ['Channels', 'Instagram · LinkedIn · X · Facebook'], ['My role', 'Calendar, captions and post concepts']],
  'social-media-campaign': [['Clients', 'CustomersChain · Dritchwear'], ['Industry', 'Crypto trading · Merchandise'], ['Work', 'Offers, launches, teasers, campaign plans'], ['My role', 'Concept, copy and scripts']],
  'email-marketing': [['Brands', 'KivoraPay · Dritchwear · Prowess'], ['Industry', 'Fintech · Merch · Education'], ['Emails', 'Welcome, follow-up and onboarding'], ['My role', 'Strategy, sequence and copy']],
  'website-copy': [['Clients', 'Chidexun · Dritchwear · Prowess · KivoraPay'], ['Industry', 'Supplies · Merch · Education · Fintech'], ['Pages', 'Homepages, product and landing pages'], ['My role', 'All copy, and for some, the build']],
  'marketing-copy': [['Clients', 'CustomersChain · KivoraPay · Dritchwear · Chidexun'], ['Work', 'Ad scripts, video scripts, product copy'], ['Formats', 'Voiceover, skit, drama, founder video'], ['My role', 'Writer and producer']],
}

function Shell({ active, children }: { active?: SampleKey; children: ReactNode }) {
  const t = sampleTypes.find(x => x.key === active)!
  return <>
    <Nav />
    <main className="st ws">
      <header className="ws-hero">
        <nav className="ws-crumb st-rise" aria-label="Breadcrumb"><Link href="/writing-samples">Writing samples</Link><span aria-hidden="true">/</span><span aria-current="page">{t.label}</span></nav>
        <h1 className="st-rise" style={{ animationDelay: '.06s' }}>{t.title}</h1>
        <p className="st-sub st-rise" style={{ animationDelay: '.12s' }}>{t.intro}</p>
        <dl className="ws-brief-row st-rise" style={{ animationDelay: '.16s' }}>
          {BRIEF[active!].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className="st-actions st-rise" style={{ animationDelay: '.2s' }}>
          <a href="mailto:hello@ladyprowess.com?subject=Writing%20project" className="st-btn blue">Start a writing project <Arrow /></a>
          <Link href="/writing-samples" className="st-btn soft">All writing samples</Link>
        </div>
      </header>
      {children}
      {active && <NextSample active={active} />}
      <Contact />
    </main>
    <Footer />
  </>
}

function NextSample({ active }: { active: SampleKey }) {
  const i = sampleTypes.findIndex(t => t.key === active)
  const next = sampleTypes[(i + 1) % sampleTypes.length]
  return <section className="ws-next" data-reveal>
    <Link href={`/writing-samples/${next.key}`}>
      <span className="st-kicker"><i />Next sample</span>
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
    </div>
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

/* ───────── Email marketing ───────── */

/** Merge tags like {first_name} are shown as tags, so it reads as a real template. */
function Merge({ text }: { text: string }) {
  return <>{text.split(/(\{[a-z_]+\})/).map((part, i) => /^\{[a-z_]+\}$/.test(part) ? <code key={i} className="ws-tag">{part}</code> : part)}</>
}

export function EmailMarketing() {
  const [key, pick] = useHashChoice(emailSequences.map(q => q.key))
  const seq = emailSequences.find(q => q.key === key)!
  const [open, setOpen] = useState(0)
  const mail = seq.emails[open]
  const choose = (k: string) => { pick(k); setOpen(0) }
  return <Shell active="email-marketing">
    <section className="ws-section">
      <div className="ws-sites" role="tablist" aria-label="Brand">
        {emailSequences.map(q => <button key={q.key} type="button" role="tab" aria-selected={q.key === key} onClick={() => choose(q.key)}>{q.brand}</button>)}
      </div>

      <div className="ws-seq" key={seq.key}>
        <div className="ws-seq-head">
          <h2>{seq.name}</h2>
          <dl>
            <div><dt>Trigger</dt><dd>{seq.trigger}</dd></div>
            <div><dt>Goal</dt><dd>{seq.goal}</dd></div>
            <div><dt>Reader</dt><dd>{seq.audience}</dd></div>
            <div><dt>Measured by</dt><dd>{seq.measure}</dd></div>
          </dl>
          <p className="ws-reader"><span>Voice</span>{seq.voice}</p>
        </div>

        <div className="ws-mail" style={{ ['--brand' as string]: seq.color }}>
          <div className="ws-inbox" role="tablist" aria-label={`${seq.brand} emails`}>
            {seq.emails.map((m, i) => <button key={m.subject} type="button" role="tab" aria-selected={i === open} onClick={() => setOpen(i)}>
              <span className="ws-inbox-when">{m.when}</span>
              <b>{m.subject}</b>
              <span className="ws-inbox-pre">{m.preview}</span>
            </button>)}
          </div>

          <article className="ws-email" key={open} aria-label={mail.subject}>
            <header className="ws-email-meta">
              <p><span>From</span>{seq.brand}</p>
              <p><span>Subject</span><b>{mail.subject}</b></p>
              <p><span>Preview</span>{mail.preview}</p>
            </header>
            <div className="ws-email-body">
              <p className="ws-email-brand">{seq.brand}</p>
              {mail.body.map((line, i) => typeof line === 'string'
                ? <p key={i}><Merge text={line} /></p>
                : <p key={i} className="ws-email-step"><b>{line[0]}</b> {line[1]}</p>)}
              <span className="ws-email-cta">{mail.cta}</span>
              <p className="ws-email-sign">{seq.sender}</p>
              {mail.ps && <p className="ws-email-ps"><b>P.S.</b> {mail.ps}</p>}
              <p className="ws-email-foot">{seq.reason} Unsubscribe · Email preferences</p>
            </div>
          </article>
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
