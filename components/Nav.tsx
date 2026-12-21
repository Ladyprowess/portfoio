'use client'

import Glyph from '@/components/Glyph'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import HolidayMarquee from './HolidayMarquee'
import ThemeToggle from '@/components/ThemeToggle'

const links = [
  { href: '/work',         label: 'Work' },
  { href: '/docs',         label: 'Docs' },
  { href: '/services',     label: 'Services' },
  { href: '/about',        label: 'About' },
  { href: '/recruiter',    label: 'CV' },
  { href: '/blog',         label: 'Blog' },
]

export default function Nav({ home = false }: { home?: boolean }) {
  const menuLinks = home ? links.filter(link => link.href !== '/recruiter') : links
  const [menuOpen, setMenuOpen] = useState(false)

  const trigger = useRef<HTMLButtonElement>(null)
  const drawer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const links = drawer.current?.querySelectorAll('a')
    const first = links?.[0]
    const last = links?.[links.length - 1]
    first?.focus()
    const close = () => { setMenuOpen(false); trigger.current?.focus() }
    const keydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key !== 'Tab') return
      const current = document.activeElement
      if (current === trigger.current) {
        e.preventDefault()
        if (e.shiftKey) last?.focus()
        else first?.focus()
      } else if ((current === first && e.shiftKey) || (current === last && !e.shiftKey)) {
        e.preventDefault()
        trigger.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1280px)')
    document.addEventListener('keydown', keydown)
    desktop.addEventListener('change', close)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', keydown)
      desktop.removeEventListener('change', close)
    }
  }, [menuOpen])

  return (
    <>
      <HolidayMarquee />
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-[var(--holiday-height,0px)] left-0 right-0 z-50 flex items-center justify-between px-[max(5%,calc((100%-1560px)/2))] py-5 bg-bg/[0.92] backdrop-blur-2xl border-b border-ink-border"
      >
        <a
          href="/"
          className="focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          <Image src="/Logo-blue.png" alt="Lady Prowess" width={170} height={44} className="site-logo h-8 w-auto" priority />
        </a>

        {/* Desktop */}
        <ul className="hidden xl:flex items-center gap-8">
          {menuLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target={l.href.startsWith('http') ? '_blank' : undefined}
                rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="font-display text-sm font-semibold text-parchment/80 hover:text-parchment focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg transition-colors duration-200"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden xl:flex xl:items-center xl:gap-3">
          <ThemeToggle />
          {!home && <a
            href="mailto:hello@ladyprowess.com"
            className="inline-flex items-center gap-2 font-display text-[0.85rem] font-bold text-on-primary bg-primary px-5 py-2.5 hover:bg-primary-dim focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg transition-colors duration-200"
          >
            Let&apos;s Work Together <Glyph name="right" />
          </a>}
        </div>

        {/* Mobile controls */}
        <div className="relative z-50 -mr-2 flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
            className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink-border bg-surface px-3 py-2 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            onClick={() => setMenuOpen((v) => !v)}
            ref={trigger}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? 'site-menu' : undefined}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <span className="flex w-5 flex-col gap-1" aria-hidden="true"><span className={`block h-px bg-parchment transition-transform ${menuOpen ? 'translate-y-[5px] rotate-45' : ''}`} /><span className={`block h-px bg-parchment transition-opacity ${menuOpen ? 'opacity-0' : ''}`} /><span className={`block h-px bg-parchment transition-transform ${menuOpen ? '-translate-y-[5px] -rotate-45' : ''}`} /></span>
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            ref={drawer}
            id="site-menu"
            role="navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-bg/[0.98] backdrop-blur-2xl xl:hidden overflow-y-auto px-8 pt-32 pb-28"
          >
            <div className="min-h-full flex flex-col items-center justify-center gap-2">
              {menuLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.055, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setMenuOpen(false)}
                  className="font-display font-extrabold text-[clamp(2.6rem,11vw,3.45rem)] leading-[1.05] text-parchment hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg transition-colors py-1"
                >
                  {l.label}
                </motion.a>
              ))}
              {!home && <motion.a
                href="mailto:hello@ladyprowess.com"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.44, duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setMenuOpen(false)}
                className="mt-6 min-h-11 inline-flex items-center justify-center font-head text-[0.7rem] font-bold tracking-[0.14em] uppercase text-on-primary bg-primary px-8 py-4 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                Let&apos;s Work Together
              </motion.a>}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.52 }}
                className="mt-5 font-head text-[0.6rem] tracking-[0.14em] uppercase text-muted"
              >
                Remote Engagements
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
