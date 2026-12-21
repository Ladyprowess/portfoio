import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import HomeHero from './HomeHero'
import Welcome from './Welcome'
import './studio.css'
import Proof from './Proof'
import Testimonials from './Testimonials'
import IntroVideo from './IntroVideo'
import YourTurn from './YourTurn'

export default function HomePage() {
  return <>
    <Nav home />
    <main className="home-layout min-h-screen bg-bg text-parchment">
      <div id="top" className="portfolio-home">
        <HomeHero />
        <Welcome />
      </div>
      <Proof />
      <section className="mx-auto max-w-[1320px] px-5 pb-20 md:px-8 md:pb-28 [&>div]:mt-0"><Testimonials /></section>
      <YourTurn intent={null} />
    </main>
    <Footer />
    <IntroVideo />
  </>
}
