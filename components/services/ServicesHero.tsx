import Glyph from '@/components/Glyph'
import { specialties } from '@/lib/specialties'

export default function ServicesHero() {
  return <header className="relative overflow-hidden pb-12 pt-28 md:pb-16 md:pt-36">
    <div aria-hidden="true" className="desk-dots absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
    <div className="relative mx-auto max-w-[1320px] px-5 md:px-8">
      <p className="font-head text-xs uppercase tracking-[.16em] text-primary">Services</p>
      <h1 className="mt-4 font-display text-4xl font-bold tracking-[-.04em] md:text-6xl">Let’s work <span className="text-primary">together.</span></h1>
      <p className="mt-4 text-muted">Choose a service to see what I deliver, explore examples or start a project.</p>
      <nav aria-label="Choose a service" className="mt-8 grid gap-x-12 md:grid-cols-2">
        {specialties.map((s) => <a key={s.key} href={`#${s.key}`} className="flex items-center justify-between gap-4 border-b border-ink-border py-4 text-base font-semibold hover:text-primary md:text-xl">
          {s.name}<span aria-hidden="true" className="text-primary"><Glyph name="down" /></span>
        </a>)}
      </nav>
    </div>
  </header>
}
