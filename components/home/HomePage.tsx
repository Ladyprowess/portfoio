import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import HomeHero from './HomeHero'
import Welcome from './Welcome'
import './studio.css'
import Doors from './Doors'
import LogoStrip from './LogoStrip'
import Testimonials from './Testimonials'
import IntroVideo from './IntroVideo'
import YourTurn from './YourTurn'

export default function HomePage() {
  return <>
    <Nav home />
    <main className="min-h-screen bg-bg text-parchment">
      <div id="top" className="portfolio-home">
        <HomeHero />
        <Welcome />
      </div>
      <LogoStrip />
      <div className="pt-16 md:pt-24"><Doors /></div>
      <section className="mx-auto max-w-[1320px] px-5 pb-20 md:px-8 md:pb-28 [&>div]:mt-0"><Testimonials /></section>
      <YourTurn intent={null} />
    </main>
    <Footer />
    <IntroVideo />
  </>
}
