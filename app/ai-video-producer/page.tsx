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
const description = 'Explore raw AI footage, product videos, prompt examples and editor handoff notes from Ngozi Peace Unegbu.'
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
      <small>Commercial work</small><h2>Presenters & product stories</h2>
      <p className="intro">I produce square explainers, vertical social videos and short animations. I plan the framing for each format so the subject and product stay visible when captions are added.</p>
      <VideoShowcase videos={aiVideos} loops={['/videos/cc-1.mp4', '/videos/cc-2.mp4', '/videos/cc-3.mp4']} />
      <div className="hidden lg:flex gap-4 mt-8">{[1,2,3].map(i =>
        <video controlsList="nodownload" disablePictureInPicture key={i} src={'/videos/cc-' + i + '.mp4'} aria-label={'Silent animated explainer ' + i} controls playsInline muted loop preload="none" className="w-1/5 aspect-[4/5] bg-black rounded-xl" poster={'/films/cc-' + i + '.jpg'} />
      )}</div>
    </section>
    <section id="process">
      <div className="bio">
        <Image src="/personal photo/headshot4.png" alt="Ngozi Peace Unegbu" width={112} height={112} />
        <div><small>My workflow</small><h2>Ngozi Peace Unegbu</h2></div>
      </div>
      <p className="intro">I’m a Nigerian AI video producer, technical writer and product builder. I’ve trained more than 200 people in AI and Web3. I use the same approach when documenting production workflows, giving editors clear notes on which takes to use and what changed between versions.</p>
      <div className="steps">
        <article><small>01 / Brief</small><h3>Plan the shot</h3><p>I turn briefs from Notion and Slack into shot lists. I capture the mood, action, framing and aspect ratio, then choose a model based on the movement and character consistency the scene needs.</p></article>
        <article><small>02 / Generation</small><h3>Test and refine</h3><p>I use character and location references, change one prompt detail at a time and log successful versions. I test new model features against the same brief so I can compare results.</p></article>
        <article><small>03 / Quality control</small><h3>Prepare the handoff</h3><p>I check faces, hands, object movement, lip sync and continuity. I separate approved takes from retries, follow the editor’s naming rules and include timing notes in the shared folder.</p></article>
      </div>
      <aside><small>Tools I use</small><p>Sora · Veo · Kling · Hailuo · Pika · Luma · Runway</p><p>I also use Claude Code, Python and OpenCV to automate production tasks, including blurring private data in screen recordings. <a className="text-primary underline" href="/work#coding">See my automation projects →</a></p></aside>
      <p className="intro">I’ve also written ad copy, planned creative concepts, managed UGC creators and edited finished videos, including sound, titles and captions.</p>
    </section>
    <p className="text-center px-6 pt-8 text-sm text-muted">© Ngozi Peace Unegbu · For viewing only. Please ask before copying, reposting or reusing my work.</p>
    <footer><h2>Have a story in mind?</h2><a href="mailto:hello@ladyprowess.com">hello@ladyprowess.com ↗</a>
      <a href="/recruiter">View CV →</a></footer>
  </main><Footer /></>
}
