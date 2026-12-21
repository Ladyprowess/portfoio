import Glyph from '@/components/Glyph'
import { ventures } from '@/lib/home-content'
import HeroStats from './HeroStats'
import LogoStrip from './LogoStrip'
import Doors from './Doors'
import './proof.css'

export default function Proof() {
  return <section className="home-proof" aria-labelledby="proof-title">
    <h2 id="proof-title">At a glance</h2>
    <HeroStats />
    <LogoStrip />
    <Doors />
    <section id="ventures" aria-labelledby="venture-title">
      <h2 id="venture-title">Businesses I run</h2>
      <ul className="proof-ventures">
        {ventures.map(v => <li key={v.name}>
          <a href={v.href} target="_blank" rel="noopener noreferrer">
            <strong>{v.name === 'KivoraPay' ? 'Kivora Pay' : v.name} <span aria-hidden="true"><Glyph name="external" /></span></strong>
            <small>{v.body}</small>
          </a>
        </li>)}
      </ul>
    </section>
  </section>
}
