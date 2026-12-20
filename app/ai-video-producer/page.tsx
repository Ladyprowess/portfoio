import type { Metadata } from 'next'
import Image from 'next/image'
import VideoShowcase from '@/components/work/VideoShowcase'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Cinema from './Cinema'
import './films.css'

// Videos she made with AI tools (web copies in /public/videos; originals in Downloads/Ai videos).
// No brand names and no links here, by request.
const aiVideos = [
  { src: '/videos/ai-4901.mp4', poster: '/videos/ai-4901.jpg', title: 'How we approach business problems', text: 'AI presenter video with captions.' },
  { src: '/videos/ai-payments.mp4', poster: '/videos/ai-payments.jpg', title: 'Payments, sorted', text: 'AI presenter video with captions.' },
  { src: '/videos/ai-bitcoin.mp4', poster: '/videos/ai-bitcoin.jpg', title: 'Buying Bitcoin? Know this first', text: 'AI presenter video for social, vertical format.' },
  { src: '/videos/ai-4903.mp4', poster: '/videos/ai-4903.jpg', title: 'The health of a business', text: 'AI presenter video with captions.' },
  { src: '/videos/ai-balance.mp4', poster: '/videos/ai-balance.jpg', title: 'Watching your balance', text: 'AI-generated product scene with captions.' },
  { src: '/videos/ai-4950.mp4', poster: '/videos/ai-4950.jpg', title: 'A client needs a logo…', text: 'AI-generated story scenes with captions.' },
]

const title = 'Ngozi Peace Unegbu | AI Video Producer'
const description = 'Compare raw AI-generated clips with finished films and episodes edited by Ngozi Peace Unegbu. Watch her presenter videos and product stories.'
const images = ['/films/market.jpg']
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: '/ai-video-producer' },
  openGraph: { title, description, images, url: '/ai-video-producer' },
  twitter: { card: 'summary_large_image', title, description, images },
}

export default function Page() {
  return <><Nav /><main className="cinema">
    <Cinema />
    <section id="commercial">
      <small className="eyebrow">Commercial work · Finished videos</small><h2>Presenters & product stories</h2>
      <p className="intro">I produce square explainers, vertical social videos and short animations. I plan the framing for each format so the subject and product stay visible when captions are added.</p>
      <VideoShowcase videos={aiVideos} loops={['/videos/cc-1.mp4', '/videos/cc-2.mp4', '/videos/cc-3.mp4']} />
      <div className="hidden lg:flex gap-4 mt-8">{[1,2,3].map(i =>
        <video controlsList="nodownload" disablePictureInPicture key={i} src={'/videos/cc-' + i + '.mp4'} aria-label={'Silent animated explainer ' + i} controls playsInline muted loop preload="none" className="w-1/5 aspect-[4/5] bg-black rounded-xl" poster={'/films/cc-' + i + '.jpg'} />
      )}</div>
    </section>
    <section id="process">
      <div className="profile">
        <div className="portrait"><Image src="/personal photo/headshot3.png" fill sizes="(max-width: 760px) 90vw, 34vw" alt="Ngozi Peace Unegbu" /></div>
        <div>
          <small className="eyebrow">Behind the work</small>
          <h2>Hi, I’m Ngozi.</h2>
          <p>I’m a Nigerian AI video producer and technical writer. On <em>The Akara Seller’s Crown</em>, I built the market scene around a small exchange between a prince and an akara seller. I used character references to carry their expressions, wardrobe and surroundings across shots.</p>
          <dl>
            <div><dt>Generation</dt><dd>I turn briefs into shot lists and test camera direction, movement and lighting across Sora, Veo, Kling, Hailuo, Pika, Luma and Runway.</dd></div>
            <div><dt>Review & delivery</dt><dd>I check facial detail, hands, motion and continuity. Editors receive selected takes grouped by scene and version, with timing notes and a record of the prompts that worked.</dd></div>
            <div><dt>Creative production</dt><dd>I also write ad copy, coordinate UGC creators and edit dialogue, sound, titles and captions. I’ve trained over 200 people in AI and Web3.</dd></div>
          </dl>
          <div className="actions"><a href="mailto:hello@ladyprowess.com">Contact me ↗</a><a href="/recruiter">View my CV →</a></div>
        </div>
      </div>
      <p className="rights">© Ngozi Peace Unegbu · Please request permission before reusing any footage.</p>
    </section>
  </main><Footer /></>
}
