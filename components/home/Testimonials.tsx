'use client'

import Glyph from '@/components/Glyph'
import { animate, motion, useInView, useMotionValue, useReducedMotion, type PanInfo } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { testimonials } from '@/lib/home-content'
import { TypeHeading } from './Motion'

const AUTO_MS = 5000

// "In their words" as a carousel: it moves on its own, loops, pauses on hover
// or when off screen, and can be swiped, dragged or stepped with the buttons
// and dots. The card in focus is the blue one.
export default function Testimonials() {
  const reduce = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLElement>(null)
  const inView = useInView(root, { margin: '-80px' })
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [focused, setFocused] = useState(false)
  const [step, setStep] = useState(0)
  const [visible, setVisible] = useState(1)
  const x = useMotionValue(0)
  const count = testimonials.length

  // One step = one card width plus the gap.
  useEffect(() => {
    const measure = () => {
      setVisible(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1)
      if (card.current) setStep(card.current.offsetWidth + (window.innerWidth >= 768 ? 16 : 12))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    const controls = animate(x, -Math.min(index, count - visible) * step, reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 32 })
    return () => controls.stop()
  }, [index, step, x, reduce, count, visible])

  const go = useCallback((i: number) => setIndex((i + count) % count), [count])

  // Advance on its own while visible and not being interacted with.
  useEffect(() => {
    if (reduce || focused || paused || !inView) return
    const t = window.setTimeout(() => { if (!document.hidden) go(index + 1) }, AUTO_MS)
    return () => window.clearTimeout(t)
  }, [index, focused, paused, inView, reduce, go])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = info.offset.x + info.velocity.x * 0.2
    if (swipe < -50) go(index + 1)
    else if (swipe > 50) go(index - 1)
    else animate(x, -Math.min(index, count - visible) * step, { type: 'spring', stiffness: 260, damping: 32 })
    setPaused(false)
  }

  return <div ref={root}
    onFocus={() => setFocused(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false) }}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        go(index + (e.key === 'ArrowRight' ? 1 : -1))
      }
    }}
    className="mt-14 md:mt-20" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
    <div className="flex items-end justify-between gap-4">
      <TypeHeading as="h3" className="font-display text-2xl font-semibold tracking-[-.03em] md:text-3xl" text="In their words" />
      <div className="flex gap-2">
        <button type="button" onClick={() => go(index - 1)} aria-label="Previous testimonial" className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-border bg-bg transition hover:border-primary hover:text-primary"><Glyph name="left" /></button>
        <button type="button" onClick={() => go(index + 1)} aria-label="Next testimonial" className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-on-primary transition hover:bg-primary-dim"><Glyph name="right" /></button>
      </div>
    </div>

    <div className="[container-type:inline-size] -mx-5 mt-6 overflow-hidden px-5 md:-mx-8 md:px-8 lg:mx-0 lg:px-0" aria-roledescription="carousel" aria-label="Testimonials">
      <motion.div style={{ x }} drag="x" dragConstraints={{ left: -(count - visible) * step, right: 0 }} dragElastic={0.12}
        onDragStart={() => setPaused(true)} onDragEnd={onDragEnd} className="flex w-max cursor-grab gap-3 active:cursor-grabbing md:gap-4">
        {testimonials.map((t, i) => {
          const on = i === index
          return <figure key={t.name} ref={i === 0 ? card : undefined} aria-hidden={!on} onClick={() => go(i)}
            className={`flex w-[82vw] max-w-[440px] md:w-[calc((100cqw-16px)/2)] lg:w-[calc((100cqw-32px)/3)] shrink-0 select-none flex-col rounded-3xl p-6 transition-[background-color,color,transform,opacity] duration-500 md:p-9 ${on ? 'scale-100 border border-transparent bg-primary text-on-primary shadow-[0_30px_60px_-30px_rgb(var(--primary)/.7)]' : 'scale-[.97] border border-ink-border bg-bg opacity-80'}`}>
            <span aria-hidden="true" className={`font-display text-5xl leading-none md:text-6xl ${on ? 'text-on-primary/50' : 'text-primary'}`}>“</span>
            <blockquote className="mt-1 font-serif text-lg leading-7 md:mt-2 md:text-xl md:leading-8">{t.quote}</blockquote>
            <figcaption className={`mt-auto pt-7 text-sm ${on ? 'text-on-primary/80' : 'text-muted'}`}><span className={`block font-semibold ${on ? 'text-on-primary' : 'text-parchment'}`}>{t.name}</span>{t.role}</figcaption>
          </figure>
        })}
      </motion.div>
    </div>

    {/* Dots; the active one fills up as the timer runs */}
    <div className="mt-6 flex items-center gap-2" role="group" aria-label="Choose a testimonial">
      {testimonials.map((t, i) => <button key={t.name} type="button" onClick={() => go(i)} aria-label={`Show testimonial ${i + 1}`} aria-pressed={i === index}
        className={`relative h-2 before:absolute before:-inset-y-3 before:inset-x-0 rounded-full ${i === index ? 'w-8 bg-primary/25' : 'w-8 bg-muted/35 hover:bg-muted/60'}`}>
        {i === index && <motion.span key={`${index}-${paused}-${inView}`} className="absolute inset-y-0 left-0 rounded-full bg-primary"
          initial={{ width: focused || paused || !inView || reduce ? '100%' : '0%' }} animate={{ width: '100%' }} transition={{ duration: focused || paused || !inView || reduce ? 0 : AUTO_MS / 1000, ease: 'linear' }} />}
      </button>)}
    </div>
  </div>
}
