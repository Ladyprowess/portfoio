import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/Footer'
import Nav from '@/components/Nav'
import '../home/home.css'
import './wrap.css'

const Arrow = () => <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
const Out = () => <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" /></svg>

/** Real figures from the year's work only. */
const glance = [
  { value: 'KivoraPay', label: 'launched, from first idea to live product' },
  { value: '4', label: 'AI film projects written, produced and edited' },
  { value: '8', label: 'trailers cut for the films and episodes' },
  { value: '30%+', label: 'client SEO growth at Point22' },
]

/** Only months with something that really happened in them. */
const months = [
  { m: 'Jan', note: 'Still searching for work' }, { m: 'Feb', note: 'A new job, at last' }, { m: 'Mar' }, { m: 'Apr', note: 'Started at LWCommerce' },
  { m: 'May' }, { m: 'Jun' }, { m: 'Jul' }, { m: 'Aug' }, { m: 'Sep', note: 'Wrapped the LWCommerce sites' },
  { m: 'Oct' }, { m: 'Nov', note: 'The Akara Seller’s Crown and The Envelope' }, { m: 'Dec', note: 'Another Woman’s Husband, and a first Christmas' },
]

const films = [
  { src: '/films/akara.jpg', title: 'The Akara Seller’s Crown', kind: 'Kingdom drama' },
  { src: '/films/bitterness-1.jpg', title: 'Bitterness', kind: 'Drama series, five episodes' },
  { src: '/films/husband.jpg', title: 'Another Woman’s Husband', kind: 'Short film' },
  { src: '/films/envelope.jpg', title: 'The Envelope', kind: 'Short film' },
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

      <section className="yw-glance" aria-labelledby="ch-glance">
        <h2 id="ch-glance" className="yw-tag">The year at a glance</h2>
        <div className="yw-numbers">
          {glance.map(n => <div key={n.label}><b>{n.value}</b><span>{n.label}</span></div>)}
        </div>
      </section>

      <section className="yw-months" aria-label="Month by month">
        <ol>
          {months.map(x => <li key={x.m} className={x.note ? 'on' : undefined}>
            <span className="yw-m">{x.m}</span>
            <span className="yw-tick" aria-hidden="true" />
            {x.note && <span className="yw-note">{x.note}</span>}
          </li>)}
        </ol>
      </section>

      <section className="yw-chapter" aria-labelledby="ch-writing">
        <div className="yw-text">
          <p className="yw-tag">Work</p>
          <h2 id="ch-writing">I wrote for crypto <span>and tech brands.</span></h2>
          <p>The new job was at Point22. I wrote guides, explainers, articles and social content for CustomersChain and CoinTime, set up client YouTube channels and grew a TikTok presence with AI-assisted video. That work contributed to client SEO growth of more than 30%.</p>
          <p>For CustomersChain I also wrote a Black Friday offer, the Powered by BitGo partnership launch and a holiday campaign.</p>
          <Link href="/writing-samples" className="st-link yw-link">Read the writing samples <Arrow /></Link>
        </div>
        <div className="yw-media yw-fan" aria-hidden="true">
          <span><Image src="/samples/customerschain/pinned-2.jpg" alt="" fill sizes="240px" /></span>
          <span><Image src="/samples/customerschain/w1d1.jpg" alt="" fill sizes="260px" /></span>
          <span><Image src="/samples/customerschain/pinned-1.jpg" alt="" fill sizes="240px" /></span>
        </div>
      </section>

      <section className="yw-chapter flip" aria-labelledby="ch-kivora">
        <div className="yw-text">
          <p className="yw-tag">Product</p>
          <h2 id="ch-kivora">I launched <span>KivoraPay.</span></h2>
          <p>I took KivoraPay from a first idea to a live product: the spending layer for crypto. People deposit USDT, USDC or Bitcoin into a naira balance, then pay bills, send money, withdraw to their bank and get paid by clients, all from one account.</p>
          <p>I led it end to end: the user problems, the payment journeys, the requirements, testing, the launch and the words on every screen.</p>
          <a href="https://kivorapay.com" target="_blank" rel="noopener noreferrer" className="st-link yw-link">Visit kivorapay.com <Out /></a>
        </div>
        <div className="yw-media yw-browser">
          <div className="yw-bar"><i /><i /><i /><em>kivorapay.com</em></div>
          <div className="yw-shot"><Image src="/samples/web/kivorapay.jpg" alt="The KivoraPay homepage" fill sizes="(max-width: 900px) 92vw, 50vw" /></div>
        </div>
      </section>

      <section className="yw-chapter" aria-labelledby="ch-films">
        <div className="yw-text">
          <p className="yw-tag">Film</p>
          <h2 id="ch-films">I started directing <span>films with AI.</span></h2>
          <p>With Frameworld Studios I wrote the scripts and the AI prompts, produced the footage and edited two short films and six drama episodes across four projects, then cut a trailer for each.</p>
          <p>Nollywood stories, told with new tools: a prince and an akara seller, a courtroom of resentment, a secret in a marriage, and an envelope that held more than money.</p>
          <Link href="/ai-video-producer" className="st-link yw-link">Watch the films <Arrow /></Link>
        </div>
        <ul className="yw-media yw-films">
          {films.map(f => <li key={f.title}>
            <span className="yw-frame"><Image src={f.src} alt="" fill sizes="(max-width: 900px) 46vw, 24vw" /></span>
            <b>{f.title}</b><span>{f.kind}</span>
          </li>)}
        </ul>
      </section>

      <section className="yw-chapter solo" aria-labelledby="ch-web">
        <div className="yw-text">
          <p className="yw-tag">Websites</p>
          <h2 id="ch-web">I built websites <span>and workflows.</span></h2>
          <p>From April to September, at LWCommerce, I designed and built WordPress websites and landing pages, including the BEGIN and LTIF projects, and an event check-in workflow that verifies attendees on site.</p>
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
        <h2 id="ch-thanks">Thank you <span>for being part of it.</span></h2>
        <p>To every client, collaborator, reader and viewer who trusted me with their words, their product or their story this year. On to 2027.</p>
        <div className="st-actions">
          <a href="mailto:hello@ladyprowess.com?subject=Working%20together%20in%202027" className="st-btn blue">Work with me in 2027 <Arrow /></a>
          <Link href="/work" className="st-btn soft">See my work</Link>
        </div>
      </section>
    </main>
    <Footer />
  </>
}
