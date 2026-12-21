import Glyph from '@/components/Glyph'
import type { Metadata } from 'next'
import Image from 'next/image'
import Commercial from './Commercial'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Cinema from './Cinema'
import './films.css'

const title = 'Ngozi Peace Unegbu | AI Video Producer'
const description = 'Compare raw AI-generated footage with edited trailers from films and series scripted, prompted and edited by Ngozi Peace Unegbu. Watch her presenter videos and product stories.'
const images = [{
  url: '/films/ai-video-producer-og-v1.jpg',
  width: 1200,
  height: 630,
  alt: 'Ngozi Peace Unegbu (Lady Prowess), AI Video Producer, alongside stills from her films',
}]
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: '/ai-video-producer' },
  openGraph: { title, description, images, url: '/ai-video-producer' },
  twitter: { card: 'summary_large_image', title, description, images },
}

export default function Page() {
  return <><Nav /><main className="cinema">
    <Cinema />
    <Commercial />
    <section id="process">
      <small className="eyebrow">Behind the work</small>
      <h2>From the first idea to the final cut</h2>
      <ol className="workflow">
        <li><h3>Creative development</h3><p>I turn a brief into a script and storyboard. I plan the setting, cast, mood and camera angles around the moment the audience needs to remember.</p></li>
        <li><h3>AI production</h3><p>I build character and location references, direct camera movement and test prompts across models. I log the settings that keep faces, wardrobe and lighting consistent.</p></li>
        <li><h3>Post-production</h3><p>I cut around dialogue and reactions, then layer voiceovers, music and sound effects. I time captions and motion graphics for each screen format.</p></li>
        <li><h3>Review & delivery</h3><p>I check hands, expressions, motion, lip sync and continuity. I deliver the final video or a folder of approved takes with scene numbers, versions and timing notes.</p></li>
      </ol>
      <div className="profile">
        <div className="portrait"><Image src="/personal photo/headshot3.png" fill sizes="(max-width: 760px) 90vw, 34vw" alt="Ngozi Peace Unegbu" /></div>
        <div>
          <small className="eyebrow">About the producer</small>
          <h2>Ngozi Peace Unegbu</h2>
          <p>I’m a Nigerian AI video producer and technical writer, also known as Lady Prowess. I produce character-driven films and help brands explain their products through stories, presenters and animation. I’ve trained more than 200 people in AI and Web3.</p>
          <dl>
            <div><dt>Video tools</dt><dd>Sora, Veo, Kling, Hailuo, Pika, Luma and Runway</dd></div>
            <div><dt>Team workflows</dt><dd>I use Notion and Slack to coordinate briefs and handoffs. I also use Claude Code, Python and OpenCV to automate production tasks.</dd></div>
          </dl>
          <a className="text-primary font-semibold hover:underline" href="/recruiter">View my CV <Glyph name="right" /></a>
        </div>
      </div>
    </section>
    <section id="hire">
      <small className="eyebrow">Work with me</small>
      <h2>Have a project in mind?</h2>
      <p>I work with brands, agencies and production teams on campaigns, product videos and films. I’m open to freelance projects, contracts and full-time roles.</p>
      <a href="mailto:hello@ladyprowess.com?subject=AI%20video%20production">hello@ladyprowess.com <Glyph name="external" /></a>
    </section>
    <p className="rights">© Ngozi Peace Unegbu · Please request permission before reusing any footage.</p>
  </main><Footer /></>
}
