import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/Footer'
import Nav from '@/components/Nav'
import '../home/home.css'
import './wrap.css'

const Arrow = () => <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
const Out = () => <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" /></svg>

/*
 * Kept on purpose: no employer or client names, and no counts of films, projects or anything else.
 * The copy is written in Peace's own voice, from her note.
 */

const films = [
  { src: '/films/akara.jpg', title: 'The Akara Seller’s Crown', kind: 'Kingdom drama' },
  { src: '/films/bitterness-1.jpg', title: 'Bitterness', kind: 'Drama series' },
  { src: '/films/husband.jpg', title: 'Another Woman’s Husband', kind: 'Short film' },
  { src: '/films/envelope.jpg', title: 'The Envelope', kind: 'Short film' },
]

/** Family moments: photos and short silent clips. Web copies, saved without location data. */
type Moment = { src: string; w: number; h: number; alt: string; video?: string }
const moments: Moment[] = [
  { src: '/wrap/2026/baby-portrait.jpg', w: 1254, h: 1254, alt: 'Our baby in a waistcoat and bow tie' },
  { src: '/wrap/2026/play-time.jpg', w: 720, h: 1280, alt: 'Playing with my baby in the chair', video: '/wrap/2026/play-time.mp4' },
  { src: '/wrap/2026/birthday.jpg', w: 1400, h: 1050, alt: 'Our baby’s birthday party' },
  { src: '/wrap/2026/white-dress.jpg', w: 1050, h: 1400, alt: 'Me in a white dress, holding a bouquet' },
  { src: '/wrap/2026/family-three.jpg', w: 1050, h: 1400, alt: 'A family photo with our baby' },
  { src: '/wrap/2026/get-together.jpg', w: 1400, h: 1050, alt: 'A family get-together' },
  { src: '/wrap/2026/walking.jpg', w: 720, h: 1280, alt: 'Our baby walking on the grass', video: '/wrap/2026/walking.mp4' },
  { src: '/wrap/2026/veil-selfie.jpg', w: 1050, h: 1400, alt: 'A selfie in my white dress and veil' },
  { src: '/wrap/2026/sofa.jpg', w: 787, h: 1400, alt: 'A hug on the red sofa' },
  { src: '/wrap/2026/family-table.jpg', w: 1050, h: 1400, alt: 'Out with family and the baby' },
  { src: '/wrap/2026/holding-baby.jpg', w: 1050, h: 1400, alt: 'Holding the baby' },
  { src: '/wrap/2026/selfie-baby.jpg', w: 1050, h: 1400, alt: 'A selfie with the baby on my back' },
]

export default function Wrap2026() {
  return <>
    <Nav />
    <main className="st yw">
      <header className="yw-hero">
        <p className="st-kicker"><i />Year in review</p>
        <h1><span className="yw-year" aria-hidden="true">2026</span><span className="yw-h1">2026 in review.</span></h1>
        <p className="yw-lede">It wasn’t a perfect year, but it was a good year. A year of answered prayers, growth, family, new opportunities and progress.</p>
      </header>

      <article className="yw-letter" aria-label="A personal note">
        <p className="yw-dropcap">On a personal note, 2026 has been a remarkable year for me. I wouldn’t say everything was perfect, but I can confidently say it was much better than 2025. And for that, I give God all the glory.</p>

        <h2>Where the year started</h2>
        <p>Looking back at 2025, I remember how challenging things were. I lost my job around April 2025, and from then until February 2026, I didn’t have another one. It was a period of uncertainty, and things didn’t go as I had planned.</p>
        <p>I couldn’t even bring myself to write a year in review for 2025, because honestly, it wasn’t the kind of year I had hoped for. But we thank God for life.</p>

        <h2>Then came February</h2>
        <p>In February 2026, I finally started a new job. The pay wasn’t what I was earning before I lost my last job, but it was a good opportunity and something I could manage.</p>
      </article>

      <section className="yw-chapter" aria-labelledby="ch-writing">
        <div className="yw-text">
          <p className="yw-tag">Writing</p>
          <h2 id="ch-writing">Most of my days, <span>I was writing.</span></h2>
          <p>Guides, explainers, articles and social posts for crypto and fintech brands, plus campaigns for Black Friday and the holidays. I also started making short videos with AI for TikTok and YouTube.</p>
          <p>That content helped those brands show up more on Google, which is the whole point.</p>
          <Link href="/writing-samples" className="st-link yw-link">Read some of my writing <Arrow /></Link>
        </div>
        <div className="yw-media yw-fan" aria-hidden="true">
          <span><Image src="/samples/social/little-payments-cover.jpg" alt="" fill sizes="240px" /></span>
          <span><Image src="/samples/social/usdt-slide-1.jpg" alt="" fill sizes="260px" /></span>
          <span><Image src="/samples/social/send-a-link-cover.jpg" alt="" fill sizes="240px" /></span>
        </div>
      </section>

      <section className="yw-chapter flip" aria-labelledby="ch-kivora">
        <div className="yw-text">
          <p className="yw-tag">My product</p>
          <h2 id="ch-kivora">I launched <span>KivoraPay.</span></h2>
          <p>This one is mine. KivoraPay lets people turn their crypto into naira and spend it: pay bills, send money, withdraw to their bank or get paid by clients, all in one place.</p>
          <p>I took it from an idea to something people can actually use, and I handled it all, from planning and testing to the words on every screen.</p>
          <a href="https://kivorapay.com" target="_blank" rel="noopener noreferrer" className="st-link yw-link">Visit kivorapay.com <Out /></a>
        </div>
        <div className="yw-media yw-browser">
          <div className="yw-bar"><i /><i /><i /><em>kivorapay.com</em></div>
          <div className="yw-shot"><Image src="/samples/web/kivorapay.jpg" alt="The KivoraPay homepage" fill sizes="(max-width: 900px) 92vw, 50vw" /></div>
        </div>
      </section>

      <section className="yw-chapter" aria-labelledby="ch-films">
        <div className="yw-text">
          <p className="yw-tag">A new skill</p>
          <h2 id="ch-films">I started learning <span>AI video production.</span></h2>
          <p>This year I started building my skills in AI movie and video production. I write the stories, create the scenes with AI and edit everything into films, drama episodes and trailers.</p>
          <p>It’s a skill I’m still growing, and every project teaches me something new.</p>
          <Link href="/ai-video-producer" className="st-link yw-link">See what I’ve made <Arrow /></Link>
        </div>
        <ul className="yw-media yw-films">
          {films.map(f => <li key={f.title}>
            <span className="yw-frame"><Image src={f.src} alt="" fill sizes="(max-width: 900px) 46vw, 24vw" /></span>
            <b>{f.title}</b><span>{f.kind}</span>
          </li>)}
        </ul>
      </section>

      <section className="yw-chapter flip" aria-labelledby="ch-web">
        <div className="yw-text">
          <p className="yw-tag">Websites</p>
          <h2 id="ch-web">I built websites <span>too.</span></h2>
          <p>I also designed and built websites and landing pages for clients, some custom-coded and some on WordPress, including a check-in system that confirms guests as they arrive at an event.</p>
          <Link href="/work#websites" className="st-link yw-link">See the websites <Arrow /></Link>
        </div>
        <div className="yw-media yw-sites">
          <a href="https://www.chidexun.com/" target="_blank" rel="noopener noreferrer" className="yw-browser" aria-label="Open the plumbing supplies website">
            <div className="yw-bar"><i /><i /><i /></div>
            <div className="yw-shot site"><Image src="/projects/chidexun.jpg" alt="Homepage of a plumbing supplies website I built" fill sizes="(max-width: 900px) 80vw, 40vw" /></div>
          </a>
          <a href="https://ltif.lwcommerce.org/" target="_blank" rel="noopener noreferrer" className="yw-browser" aria-label="Open the trade and investment forum website">
            <div className="yw-bar"><i /><i /><i /></div>
            <div className="yw-shot site"><Image src="/projects/ltif.jpg" alt="Homepage of a trade and investment forum website I built" fill sizes="(max-width: 900px) 70vw, 34vw" /></div>
          </a>
        </div>
      </section>

      <section className="yw-home" aria-labelledby="ch-home">
        <p className="yw-tag">At home</p>
        <h2 id="ch-home">Beyond work, a lot of <span>beautiful things happened.</span></h2>
        <ul>
          <li><b>My baby turned one.</b><span>And this December was our baby’s first Christmas.</span></li>
          <li><b>Our marriage reached another milestone.</b><span>My husband and I made progress in several areas of our lives.</span></li>
          <li><b>More time with my family.</b><span>I spent more time with the people who matter most.</span></li>
        </ul>
        <div className="yw-photos">
          {moments.map(p => <figure key={p.src}>
            {p.video
              ? <video src={p.video} poster={p.src} width={p.w} height={p.h} autoPlay muted loop playsInline preload="metadata" aria-label={p.alt} />
              : <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 700px) 46vw, (max-width: 1000px) 30vw, 360px" />}
          </figure>)}
        </div>
        <p className="yw-home-note">We may not have achieved everything we wanted, but we made meaningful progress, and that alone is worth celebrating.</p>
      </section>

      <section className="yw-grew" aria-labelledby="ch-grew">
        <p className="yw-tag">What the year gave me</p>
        <h2 id="ch-grew">Clarity, <span>and growth.</span></h2>
        <ul>
          <li><b>I became clearer about my vision.</b><span>And I understood myself better.</span></li>
          <li><b>I learned and experienced new things.</b><span>I made progress, and had more reasons to be grateful.</span></li>
          <li><b>It wasn’t a perfect year.</b><span>But it was a good year, and much better than the one before it.</span></li>
        </ul>
      </section>

      <section className="yw-thanks" aria-labelledby="ch-thanks">
        <p className="yw-prayer">Thank You, God, for 2026. I don’t take any of it for granted.</p>
        <h2 id="ch-thanks">And thank you <span>for being here.</span></h2>
        <p>To everyone who worked with me, read my writing or watched what I made this year, thank you. See you in 2027.</p>
        <div className="st-actions">
          <a href="mailto:hello@ladyprowess.com?subject=Working%20together%20in%202027" className="st-btn blue">Work with me in 2027 <Arrow /></a>
          <Link href="/work" className="st-btn soft">See my work</Link>
        </div>
      </section>
    </main>
    <Footer />
  </>
}
