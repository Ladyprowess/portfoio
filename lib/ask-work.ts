// The facts the "Ask about my work" chat may use. The visitor's own AI reads them through the tools in
// app/api/mcp/route.ts, so every answer comes from the same content files the pages render, never from
// anything written only for the chat. Each item carries its page or external link, so the AI can point to it.

import { products, python, automations } from './builds-content'
import { websites, writing, learning, caseStudies } from './work-content'
import { services } from './services-content'
import { clients } from './home-content'
import { headline, pitch, workTypes, experience, skills, achievements, awards, certifications, education, LINKEDIN_URL } from './recruiter-content'
import { ventures } from './ventures'
import { SITE_URL } from './site'

export const WORK_CATEGORIES = {
  product: 'Digital products she led and built, such as KivoraPay and Velantrii',
  website: 'Websites she designed and built for businesses',
  writing: 'Publications and companies she has written for',
  learning: 'Courses, lessons and resource libraries she created',
  case_study: 'Written brand and product case studies',
  python: 'Python tools and automation scripts',
  client: 'Companies she has worked with and what she did for each',
} as const

export type WorkCategory = keyof typeof WORK_CATEGORIES

export type WorkItem = { id: string; category: WorkCategory; title: string; summary: string; details?: string; url?: string }

const absolute = (href?: string) => (href && href.startsWith('/') ? `${SITE_URL}${href}` : href)

function slug(value: string) {
  return value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

// Built once per server instance: the content files are static, so the index never goes stale between deploys.
export const workIndex: WorkItem[] = [
  ...products.map((p) => ({
    id: `product-${p.id}`, category: 'product' as const, title: p.name,
    summary: `${p.kind}${p.status ? ` (${p.status})` : ''}. ${p.summary}`,
    details: `${p.did.join(' ')} Stack: ${p.stack}.`, url: absolute(p.href) ?? `${SITE_URL}/work#products`,
  })),
  ...python.map((p) => ({
    id: `python-${p.id}`, category: 'python' as const, title: p.name, summary: `${p.kind}. ${p.summary}`,
    details: `${p.did.join(' ')} Stack: ${p.stack}.`, url: `${SITE_URL}/work#coding`,
  })),
  ...automations.map((a) => ({
    id: `python-${slug(a.title)}`, category: 'python' as const, title: a.title, summary: a.text, url: `${SITE_URL}/work#coding`,
  })),
  ...websites.map((w) => ({ id: `website-${slug(w.title)}`, category: 'website' as const, title: w.title, summary: w.description, url: w.href })),
  ...writing.map((w) => ({ id: `writing-${slug(w.title)}`, category: 'writing' as const, title: w.title, summary: w.description, url: w.href })),
  ...learning.map((l) => ({ id: `learning-${slug(l.title)}`, category: 'learning' as const, title: l.title, summary: l.description, url: l.href })),
  ...caseStudies.map((c) => ({ id: `case-${slug(c.name)}`, category: 'case_study' as const, title: c.name, summary: c.desc, url: c.href })),
  ...clients.map((c) => ({ id: `client-${slug(c.name)}`, category: 'client' as const, title: c.name, summary: c.did, url: c.href })),
]

export function searchWork(query: string | undefined, category: WorkCategory | undefined, limit: number) {
  const words = (query ?? '').toLowerCase().split(/\s+/).filter((w) => w.length > 1)
  return workIndex
    .filter((item) => !category || item.category === category)
    .map((item) => {
      const text = `${item.title} ${item.summary} ${item.details ?? ''}`.toLowerCase()
      return { item, score: words.reduce((sum, w) => sum + (text.includes(w) ? (item.title.toLowerCase().includes(w) ? 3 : 1) : 0), 0) }
    })
    .filter(({ score }) => words.length === 0 || score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => ({ id: item.id, category: item.category, title: item.title, summary: item.summary, url: item.url }))
}

export function getWorkItem(id: string) {
  return workIndex.find((item) => item.id === id) ?? null
}

export function servicesSummary() {
  return services.map((s) => ({
    name: s.name, forWhen: s.problem, whatSheDoes: s.body, includes: s.includes,
    proof: s.proof.map((p) => ({ label: p.label, url: absolute(p.href) })),
  }))
}

export function profileSummary() {
  return {
    name: 'Ngozi Peace Unegbu (Lady Prowess)',
    formerName: 'Ngozi Peace Okafor, on older work and certificates',
    headline, pitch, availability: workTypes,
    experience: experience.map((r) => ({ role: r.role, organisation: r.org, when: r.when, highlights: r.points.slice(0, 2) })),
    skills: skills.map((s) => `${s.group}: ${s.items}`),
    achievements: achievements.map((a) => `${a.label}: ${a.text}`), awards: awards.map((a) => `${a.title}, ${a.org}`),
    certifications: certifications.map((c) => `${c.title}, ${c.org}`),
    education: `${education.title}, ${education.org}, ${education.year}`,
    ventures: ventures.map((v) => ({ name: v.name, summary: v.summary, website: v.website, status: v.status })),
    contact: { email: 'hello@ladyprowess.com', cv: `${SITE_URL}/recruiter`, linkedin: LINKEDIN_URL, contactPage: `${SITE_URL}/#contact` },
  }
}
