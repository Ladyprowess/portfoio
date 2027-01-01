'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import posthog from 'posthog-js'
import { ADMIN_EVENT, ADMIN_KEY, AdminIcon } from '@/components/admin/AdminShell'
import type { CmsPost } from '@/lib/blog-cms'
import { newsletterTopics, type NewsletterSubscriber } from '@/lib/newsletter'

const post = (url: string, body: object) =>
  fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    .then(async r => { const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.error || 'Could not load.'); return d })

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}
const day = (iso: string | null) => iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'

type State = 'draft' | 'published' | 'scheduled'
function stateOf(p: CmsPost): State {
  if (p.status === 'draft') return 'draft'
  return p.published_at && new Date(p.published_at) > new Date() ? 'scheduled' : 'published'
}
const STATE_STYLE: Record<State, string> = {
  published: 'bg-[#E6F5EC] text-[#15753F] dark:bg-[#123224] dark:text-[#6FD59B]',
  scheduled: 'bg-[#FFF3DC] text-[#8A5200] dark:bg-[#3A2A0E] dark:text-[#F3C26B]',
  draft: 'bg-surface-2 text-muted',
}

function Dashboard({ password }: { password: string }) {
  const [posts, setPosts] = useState<CmsPost[] | null>(null)
  const [subs, setSubs] = useState<NewsletterSubscriber[] | null>(null)
  const [pending, setPending] = useState<number | null>(null)
  const [problem, setProblem] = useState('')

  useEffect(() => {
    post('/api/blog-posts', { action: 'list', password }).then(d => setPosts(d.posts || [])).catch(e => { setPosts([]); setProblem(e.message) })
    post('/api/newsletter/subscribers', { action: 'list', password }).then(d => setSubs(d.subscribers || [])).catch(e => { setSubs([]); setProblem(e.message) })
    post('/api/blog-comments-admin', { action: 'list', status: 'pending', password }).then(d => setPending((d.comments || []).length)).catch(() => setPending(null))
  }, [password])

  const stats = useMemo(() => {
    const active = (subs || []).filter(s => s.status === 'active')
    const monthAgo = Date.now() - 30 * 864e5
    const states = (posts || []).map(stateOf)
    return {
      active: active.length,
      paid: active.filter(s => s.tier === 'paid').length,
      newThisMonth: active.filter(s => new Date(s.created_at).getTime() > monthAgo).length,
      published: states.filter(s => s === 'published').length,
      drafts: states.filter(s => s === 'draft').length,
      scheduled: states.filter(s => s === 'scheduled').length,
      topics: newsletterTopics.map(t => ({ topic: t, count: active.filter(s => s.topics.includes('All') || s.topics.includes(t)).length })),
      everything: active.filter(s => s.topics.includes('All')).length,
    }
  }, [posts, subs])

  const loading = posts === null || subs === null
  const v = (n: number) => loading ? '—' : n.toLocaleString()
  const topTopic = Math.max(1, ...stats.topics.map(t => t.count))

  return <main className="mx-auto max-w-[1180px] px-5 py-8 md:px-8 md:py-10">
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-sm text-muted">{new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <h1 className="mt-1 font-display text-[28px] font-semibold leading-tight tracking-tight text-parchment md:text-[32px]">{greeting()}, Peace</h1>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link href="/admin/broadcast" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-ink-border bg-surface px-4 text-sm font-semibold text-parchment hover:border-primary/50"><AdminIcon name="send" className="h-4 w-4" />Write to subscribers</Link>
        <Link href="/admin/blog?new=1" className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-on-primary hover:opacity-90"><AdminIcon name="pen" className="h-4 w-4" />New post</Link>
      </div>
    </header>

    {problem && <p role="status" className="mt-6 rounded-lg border border-[#F1D08A] bg-[#FFF8E8] px-4 py-3 text-sm text-[#5C3B00] dark:border-[#5A4316] dark:bg-[#2A2110] dark:text-[#F3D79A]">Some numbers could not load: {problem}</p>}

    <section aria-label="Overview" className="mt-8 grid grid-cols-2 overflow-hidden rounded-xl border border-ink-border bg-surface lg:grid-cols-4">
      {[
        { label: 'Active subscribers', value: v(stats.active), note: loading ? '' : `${stats.paid.toLocaleString()} paid · ${stats.newThisMonth.toLocaleString()} new in 30 days`, href: '/admin/subscribers' },
        { label: 'Published posts', value: v(stats.published), note: loading ? '' : `${stats.drafts.toLocaleString()} ${stats.drafts === 1 ? 'draft' : 'drafts'}`, href: '/admin/blog' },
        { label: 'Scheduled', value: v(stats.scheduled), note: 'Posts set to go live later', href: '/admin/blog' },
        { label: 'Comments to review', value: pending === null ? '—' : pending > 20 ? '20+' : String(pending), note: 'Waiting for approval', href: '/admin/comments' },
      ].map((s, i) => <Link key={s.label} href={s.href} className={`group p-5 transition-colors hover:bg-surface-2 md:p-6 ${i % 2 ? 'border-l border-ink-border' : ''} ${i > 1 ? 'border-t border-ink-border lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
        <p className="text-[13px] font-medium text-muted">{s.label}</p>
        <p className="mt-2 font-display text-[30px] font-semibold leading-none tracking-tight text-parchment">{s.value}</p>
        <p className="mt-2 text-xs text-muted">{s.note}</p>
      </Link>)}
    </section>

    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <section aria-labelledby="recent-posts" className="min-w-0 rounded-xl border border-ink-border bg-surface">
        <div className="flex items-center justify-between border-b border-ink-border px-5 py-4">
          <h2 id="recent-posts" className="text-[15px] font-semibold text-parchment">Recent posts</h2>
          <Link href="/admin/blog" className="text-sm font-medium text-primary hover:underline">All posts</Link>
        </div>
        {loading ? <p className="px-5 py-10 text-center text-sm text-muted">Loading…</p>
          : !posts!.length ? <div className="px-5 py-12 text-center"><p className="text-sm text-muted">No posts yet.</p><Link href="/admin/blog?new=1" className="mt-3 inline-block text-sm font-semibold text-primary">Write your first post</Link></div>
          : <ul>{posts!.slice(0, 6).map(p => { const st = stateOf(p); return <li key={p.id} className="border-b border-ink-border last:border-b-0">
              <Link href="/admin/blog" className="flex items-center gap-4 px-5 py-3.5 hover:bg-surface-2">
                <span className="min-w-0 flex-1"><b className="block truncate text-sm font-medium text-parchment">{p.title || 'Untitled'}</b><span className="text-xs text-muted">{p.category}{p.newsletter_topic ? ` · ${p.newsletter_topic}` : ''}</span></span>
                <span className={`rounded-md px-2 py-0.5 text-xs font-medium capitalize ${STATE_STYLE[st]}`}>{st}</span>
                <span className="hidden w-24 text-right text-xs text-muted sm:block">{day(st === 'draft' ? p.updated_at : p.published_at)}</span>
              </Link>
            </li> })}</ul>}
      </section>

      <section aria-labelledby="audience" className="min-w-0 rounded-xl border border-ink-border bg-surface">
        <div className="flex items-center justify-between border-b border-ink-border px-5 py-4">
          <h2 id="audience" className="text-[15px] font-semibold text-parchment">Audience by topic</h2>
          <Link href="/admin/subscribers" className="text-sm font-medium text-primary hover:underline">Manage</Link>
        </div>
        <ul className="flex flex-col gap-3.5 px-5 py-5">
          {stats.topics.map(t => <li key={t.topic}>
            <div className="flex justify-between text-sm"><span className="text-parchment">{t.topic}</span><span className="tabular-nums text-muted">{v(t.count)}</span></div>
            <div className="mt-1.5 h-1.5 rounded-full bg-surface-2"><div className="h-full rounded-full bg-primary/70" style={{ width: `${loading ? 0 : (t.count / topTopic) * 100}%` }} /></div>
          </li>)}
        </ul>
        <p className="border-t border-ink-border px-5 py-3.5 text-xs leading-5 text-muted">{loading ? '' : `${stats.everything.toLocaleString()} of these get every topic. Counts include them in each row.`}</p>
      </section>
    </div>

    <section aria-label="Shortcuts" className="mt-6 grid gap-px overflow-hidden rounded-xl border border-ink-border bg-ink-border sm:grid-cols-3">
      {[
        { href: '/admin/email', icon: 'mail' as const, title: 'Email inbox', text: 'Send, schedule and follow up on one-to-one emails.' },
        { href: '/admin/subscribers', icon: 'users' as const, title: 'Import subscribers', text: 'Bring in a Substack CSV and set topics and tiers.' },
        { href: '/support', icon: 'diamond' as const, title: 'Venture support page', text: 'The public page for funding and partnerships.' },
      ].map(s => <Link key={s.title} href={s.href} className="flex gap-3 bg-surface p-5 hover:bg-surface-2">
        <span className="mt-0.5 text-primary"><AdminIcon name={s.icon} /></span>
        <span><b className="block text-sm font-semibold text-parchment">{s.title}</b><span className="mt-1 block text-[13px] leading-5 text-muted">{s.text}</span></span>
      </Link>)}
    </section>
  </main>
}

export default function AdminPage() {
  const [password, setPassword] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const saved = sessionStorage.getItem(ADMIN_KEY)
    if (saved) { setPassword(saved); verify(saved) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  async function verify(value: string) {
    setLoading(true)
    setError('')
    const response = await fetch('/api/admin-auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: value }) })
    const data = await response.json()
    setLoading(false)
    if (!response.ok) {
      sessionStorage.removeItem(ADMIN_KEY)
      window.dispatchEvent(new Event(ADMIN_EVENT))
      setError(data.error || 'Could not unlock the admin area.')
      return
    }
    sessionStorage.setItem(ADMIN_KEY, value)
    window.dispatchEvent(new Event(ADMIN_EVENT))
    posthog.capture('admin_access_granted')
    // Came from another admin page (e.g. /admin/email): go straight back there.
    const next = new URLSearchParams(window.location.search).get('next')
    if (next?.startsWith('/admin/')) { window.location.replace(next); return }
    setUnlocked(true)
  }

  if (!unlocked) return <main className="flex min-h-screen items-center justify-center bg-bg px-5">
    <form onSubmit={event => { event.preventDefault(); verify(password) }} className="w-full max-w-sm">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary font-display text-sm font-bold text-on-primary">LP</span>
      <h1 className="mt-6 font-display text-[28px] font-semibold tracking-tight text-parchment">Sign in to your admin</h1>
      <p className="mt-2 text-sm leading-6 text-muted">Posts, newsletter, email and subscribers.</p>
      <label className="mt-7 block text-sm font-medium text-parchment">Password
        <input type="password" autoFocus value={password} onChange={event => setPassword(event.target.value)} className="mt-2 w-full rounded-lg border border-ink-border bg-surface px-3.5 py-2.5 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
      </label>
      {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
      <button disabled={loading} className="mt-4 w-full rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary disabled:opacity-50">{loading ? 'Checking…' : 'Sign in'}</button>
      <Link href="/" className="mt-6 block text-center text-sm text-muted hover:text-primary">Back to website</Link>
    </form>
  </main>

  return <Dashboard password={password} />
}
