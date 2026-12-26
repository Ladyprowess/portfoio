'use client'

// The admin frame: a sidebar grouped by job (the layout Ghost, beehiiv and
// Substack use), and a top bar with a slide-out menu on phones. It stays hidden
// until the admin is unlocked, so the sign-in screen stands on its own.

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, type ReactNode } from 'react'

export const ADMIN_KEY = 'ladyprowess_admin_password'
export const ADMIN_EVENT = 'ladyprowess-admin-auth'

const I = {
  home: <><path d="M4 11 12 4l8 7" /><path d="M6 9.5V20h12V9.5" /></>,
  pen: <><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" /><path d="m13.5 6.5 4 4" /></>,
  send: <><path d="M21 3 10 14" /><path d="m21 3-7 18-4-7-7-4 18-7Z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c1.9.7 3.1 2.5 3.5 5.2" /></>,
  chat: <path d="M4 5h16v11H9l-5 4V5Z" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" /></>,
  diamond: <path d="M12 3 21 12l-9 9-9-9 9-9Z" />,
  out: <><path d="M15 4h4v16h-4" /><path d="M10 8l-4 4 4 4M6 12h10" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
}
export function AdminIcon({ name, className = 'h-[18px] w-[18px]' }: { name: keyof typeof I; className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[name]}</svg>
}

type Item = { href: string; label: string; icon: keyof typeof I; external?: boolean }
const GROUPS: { title?: string; items: Item[] }[] = [
  { items: [{ href: '/admin', label: 'Home', icon: 'home' }] },
  { title: 'Publish', items: [
    { href: '/admin/blog', label: 'Posts', icon: 'pen' },
    { href: '/admin/broadcast', label: 'Newsletter', icon: 'send' },
    { href: '/admin/email', label: 'Email', icon: 'mail' },
  ] },
  { title: 'Audience', items: [
    { href: '/admin/subscribers', label: 'Subscribers', icon: 'users' },
    { href: '/admin/comments', label: 'Comments', icon: 'chat' },
  ] },
  { title: 'Site', items: [
    { href: '/blog', label: 'View blog', icon: 'globe', external: true },
    { href: '/support', label: 'Venture support', icon: 'diamond', external: true },
  ] },
]

function isActive(path: string, href: string) {
  return href === '/admin' ? path === '/admin' : path === href || path.startsWith(`${href}/`)
}

function Nav({ path, onNavigate }: { path: string; onNavigate?: () => void }) {
  return <nav aria-label="Admin" className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 pb-4">
    {GROUPS.map((g, i) => <div key={i}>
      {g.title && <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[.12em] text-muted">{g.title}</p>}
      <ul className="flex flex-col gap-0.5">
        {g.items.map(item => {
          const active = !item.external && isActive(path, item.href)
          return <li key={item.href}>
            <Link href={item.href} onClick={onNavigate} aria-current={active ? 'page' : undefined}
              {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${active ? 'bg-primary/10 text-primary' : 'text-muted hover:bg-surface-2 hover:text-parchment'}`}>
              <AdminIcon name={item.icon} />
              <span className="flex-1">{item.label}</span>
              {item.external && <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 opacity-60" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>}
            </Link>
          </li>
        })}
      </ul>
    </div>)}
  </nav>
}

function Brand() {
  return <Link href="/admin" className="flex items-center gap-2.5 px-6 py-5">
    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-display text-sm font-bold text-on-primary">LP</span>
    <span className="leading-tight"><b className="block text-sm font-semibold text-parchment">Lady Prowess</b><span className="text-xs text-muted">Admin</span></span>
  </Link>
}

function signOut() {
  sessionStorage.removeItem(ADMIN_KEY)
  window.dispatchEvent(new Event(ADMIN_EVENT))
  window.location.href = '/admin'
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const path = usePathname() || '/admin'
  const [unlocked, setUnlocked] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const check = () => setUnlocked(!!sessionStorage.getItem(ADMIN_KEY))
    check()
    window.addEventListener(ADMIN_EVENT, check)
    return () => window.removeEventListener(ADMIN_EVENT, check)
  }, [])
  useEffect(() => { setOpen(false) }, [path])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!unlocked) return <>{children}</>

  const current = GROUPS.flatMap(g => g.items).find(i => !i.external && isActive(path, i.href))

  return <div className="min-h-screen bg-bg lg:pl-60">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-ink-border bg-surface lg:flex">
      <Brand />
      <Nav path={path} />
      <button type="button" onClick={signOut} className="mx-3 mb-4 flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-muted hover:bg-surface-2 hover:text-parchment"><AdminIcon name="out" />Sign out</button>
    </aside>

    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-ink-border bg-surface/95 px-4 backdrop-blur lg:hidden">
      <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="flex h-10 w-10 items-center justify-center rounded-lg text-parchment hover:bg-surface-2"><AdminIcon name="menu" className="h-5 w-5" /></button>
      <span className="text-sm font-semibold text-parchment">{current?.label ?? 'Admin'}</span>
    </header>

    {open && <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-surface shadow-xl">
        <div className="flex items-center justify-between pr-3"><Brand /><button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-surface-2"><AdminIcon name="x" className="h-5 w-5" /></button></div>
        <Nav path={path} onNavigate={() => setOpen(false)} />
        <button type="button" onClick={signOut} className="mx-3 mb-4 flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-muted hover:bg-surface-2"><AdminIcon name="out" />Sign out</button>
      </div>
    </div>}

    <div className="admin-content">{children}</div>
  </div>
}
