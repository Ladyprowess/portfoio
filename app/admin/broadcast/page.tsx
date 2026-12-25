'use client'

// Email subscribers: the newsletter version of "New email". Write a subject and
// a message (or paste an HTML email), check the preview, and send it to your
// subscribers. It goes out from hello@ladyprowess.com with your signature and is
// never published on the blog. Large lists are sent through the same daily
// queue as blog newsletters, so the Resend limit is respected.

import { useEffect, useMemo, useState } from 'react'
import AdminNav from '@/components/AdminNav'
import {
  emailDocument,
  GENERAL_EMAIL_MARKER,
  newsletterTopics,
  plainTextToEmailHtml,
  type NewsletterSubscriber,
} from '@/lib/newsletter'

const field = 'w-full rounded-xl border border-ink-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary'
const DRAFT_KEY = 'ladyprowess_broadcast_draft'
const TEST_KEY = 'ladyprowess_broadcast_test_email'

type Draft = { subject: string; preview: string; mode: 'write' | 'html'; text: string; html: string; topic: string; tier: 'all' | 'free' | 'paid' }
const emptyDraft: Draft = { subject: '', preview: '', mode: 'write', text: '', html: '', topic: 'All', tier: 'all' }

// A pasted full HTML document is reduced to what is inside <body>, and a
// signature already in it is removed, because the page adds the signature itself.
function bodyOf(html: string) {
  const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? html
  return body
    .replace(/<table\b[^>]*>(?:(?!<table\b)[\s\S])*?I help tech products get understood and trusted[\s\S]*?<\/table>/gi, '')
    .trim()
}

export default function BroadcastPage() {
  const [password, setPassword] = useState('')
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([])
  const [draft, setDraft] = useState<Draft>(emptyDraft)
  const [testEmail, setTestEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    const saved = sessionStorage.getItem('ladyprowess_admin_password') || ''
    if (!saved) { window.location.replace('/admin?next=/admin/broadcast'); return }
    setPassword(saved)
    try { const d = localStorage.getItem(DRAFT_KEY); if (d) setDraft({ ...emptyDraft, ...JSON.parse(d) }) } catch { /* no saved draft */ }
    setTestEmail(localStorage.getItem(TEST_KEY) || '')
    fetch('/api/newsletter/subscribers', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'list', password: saved }) })
      .then(r => r.json()).then(d => setSubscribers(d.subscribers || [])).catch(() => null)
  }, [])

  // Keep the draft, so nothing is lost on a refresh.
  useEffect(() => { if (password) localStorage.setItem(DRAFT_KEY, JSON.stringify(draft)) }, [draft, password])

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => { setDraft(d => ({ ...d, [key]: value })); setStatus('') }
  const message = draft.mode === 'html' ? bodyOf(draft.html) : plainTextToEmailHtml(draft.text)

  // Same matching as the send route: "All" reaches everyone active.
  const recipients = useMemo(() => subscribers.filter(s =>
    s.status === 'active' &&
    (draft.topic === 'All' || s.topics.includes('All') || s.topics.includes(draft.topic)) &&
    (draft.tier === 'all' || s.tier === draft.tier)), [subscribers, draft.topic, draft.tier])

  const previewHtml = useMemo(() => emailDocument({
    title: draft.subject, excerpt: draft.preview, contentHtml: `${GENERAL_EMAIL_MARKER}${message}`,
    topic: draft.topic, unsubscribeUrl: '#',
  }), [draft.subject, draft.preview, draft.topic, message])

  async function send(action: 'test' | 'send') {
    if (!draft.subject.trim() || !message) { setStatus('Add a subject and a message first.'); return }
    if (action === 'test' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(testEmail)) { setStatus('Enter the email address to send the test to.'); return }
    if (action === 'send' && !window.confirm(`Send “${draft.subject}” to ${recipients.length} subscriber${recipients.length === 1 ? '' : 's'} now?`)) return
    setBusy(true); setStatus(action === 'test' ? 'Sending test...' : 'Sending...')
    if (action === 'test') localStorage.setItem(TEST_KEY, testEmail)
    try {
      const response = await fetch('/api/newsletter/send', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, general: true, password, email: testEmail, title: draft.subject.trim(), excerpt: draft.preview.trim(), contentHtml: message, topic: draft.topic, tier: draft.tier }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Could not send the email.')
      if (action === 'test') { setStatus(`Test sent to ${testEmail}. Check your inbox.`); return }
      let note = `Sent to ${data.sent} of ${data.count} subscribers.`
      if (data.waiting) note += ` The other ${data.waiting} are queued and go out automatically when the daily email limit resets.`
      if (data.problem) note += ` Sending paused: ${data.problem}`
      setStatus(note)
      localStorage.removeItem(DRAFT_KEY)
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Could not send the email.')
    } finally { setBusy(false) }
  }

  if (!password) return null

  return <main className="min-h-screen bg-bg">
    <AdminNav />
    <section className="mx-auto max-w-[1240px] px-5 py-10 md:px-8">
      <p className="font-head text-[11px] uppercase tracking-[.14em] text-primary">Email subscribers</p>
      <h1 className="mt-2 font-display text-3xl font-semibold">Write to your subscribers</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Sent from hello@ladyprowess.com with your signature. It is not posted on the blog.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="flex flex-col gap-4">
          <label className="text-sm font-semibold">Subject
            <input value={draft.subject} onChange={e => set('subject', e.target.value)} className={`mt-2 ${field}`} placeholder="What the email is about" />
          </label>
          <label className="text-sm font-semibold">Preview line <span className="font-normal text-muted">(optional, shown after the subject in the inbox)</span>
            <input value={draft.preview} onChange={e => set('preview', e.target.value)} className={`mt-2 ${field}`} />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">Send to
              <select value={draft.topic} onChange={e => set('topic', e.target.value)} className={`mt-2 ${field}`}>
                <option value="All">All subscribers</option>
                {newsletterTopics.map(t => <option key={t} value={t}>{t} subscribers</option>)}
              </select>
            </label>
            <label className="text-sm font-semibold">Tier
              <select value={draft.tier} onChange={e => set('tier', e.target.value as Draft['tier'])} className={`mt-2 ${field}`}>
                <option value="all">Free and paid</option>
                <option value="free">Free only</option>
                <option value="paid">Paid only</option>
              </select>
            </label>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Message</span>
              <div className="flex rounded-full border border-ink-border p-0.5 text-xs font-semibold">
                {([['write', 'Write'], ['html', 'Paste HTML']] as const).map(([k, t]) =>
                  <button key={k} onClick={() => set('mode', k)} className={`rounded-full px-3 py-1.5 ${draft.mode === k ? 'bg-primary text-on-primary' : 'text-muted hover:text-parchment'}`}>{t}</button>)}
              </div>
            </div>
            {draft.mode === 'write'
              ? <textarea value={draft.text} onChange={e => set('text', e.target.value)} rows={14} placeholder={'Hi friend,\n\nWrite your message here. Leave an empty line between paragraphs.'} className={`mt-2 resize-y leading-6 ${field}`} />
              : <textarea value={draft.html} onChange={e => set('html', e.target.value)} rows={14} spellCheck={false} placeholder="Paste your HTML email code here" className={`mt-2 resize-y font-mono text-xs leading-5 ${field}`} />}
            <p className="mt-2 text-xs text-muted">Your signature is added at the bottom automatically, so don’t include it in your message.</p>
          </div>

          <div className="flex flex-wrap items-end gap-3 border-t border-ink-border pt-5">
            <label className="min-w-[220px] flex-1 text-sm font-semibold">Send a test to
              <input type="email" value={testEmail} onChange={e => setTestEmail(e.target.value)} className={`mt-2 ${field}`} placeholder="Your email address" />
            </label>
            <button disabled={busy} onClick={() => send('test')} className="rounded-full border border-primary/30 bg-primary/[0.07] px-5 py-3 text-sm font-semibold text-primary disabled:opacity-50">Send test</button>
          </div>
          <button disabled={busy || !recipients.length} onClick={() => send('send')} className="rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-on-primary disabled:opacity-50">
            {busy ? 'Sending...' : `Send to ${recipients.length} subscriber${recipients.length === 1 ? '' : 's'}`}
          </button>
          {status && <p className="text-sm leading-6 text-parchment">{status}</p>}
        </div>

        <div>
          <p className="text-sm font-semibold">Preview</p>
          <div className="mt-2 overflow-hidden rounded-2xl border border-ink-border bg-white">
            <div className="border-b border-ink-border px-4 py-3 text-sm">
              <p className="font-semibold text-[#121212]">{draft.subject || 'Subject'}</p>
              <p className="truncate text-xs text-[#6B7280]">Lady Prowess &lt;hello@ladyprowess.com&gt;{draft.preview ? ` · ${draft.preview}` : ''}</p>
            </div>
            <iframe title="Email preview" srcDoc={previewHtml} sandbox="" className="h-[720px] w-full bg-white" />
          </div>
        </div>
      </div>
    </section>
  </main>
}
