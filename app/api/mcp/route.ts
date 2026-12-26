// The MCP server behind the "Ask about my work" chat (components/AskMyWork.tsx). The visitor's own AI, through
// TensorPass AI Connect, reads Ngozi's work, services, profile and blog through these tools. Every tool is
// read-only and public: the server holds no visitor data, and no tool takes a URL or writes anything.
// Stateless, as the MCP Streamable HTTP transport allows: each POST builds a fresh server and transport.

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js'
import { z } from 'zod'
import { WORK_CATEGORIES, getWorkItem, profileSummary, searchWork, servicesSummary, type WorkCategory } from '@/lib/ask-work'
import { getPublishedPosts } from '@/lib/blog-cms'
import { blogPosts as codePosts } from '@/lib/blog-posts'
import { SITE_URL } from '@/lib/site'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_BODY_BYTES = 64 * 1024
const RATE_LIMIT = 60
const RATE_WINDOW_MS = 60_000

// Best effort per serverless instance: enough to stop one visitor's runaway loop, not a global quota.
const hits = new Map<string, { count: number; resetAt: number }>()
function limited(ip: string) {
  const now = Date.now()
  const entry = hits.get(ip)
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS })
    if (hits.size > 5000) hits.clear()
    return false
  }
  entry.count += 1
  return entry.count > RATE_LIMIT
}

// The blog lives in Supabase; a short cache keeps a chat's repeated searches off the database.
let postsCache: { at: number; posts: { title: string; excerpt: string; category: string; url: string; published: string | null }[] } | null = null
async function blogPosts() {
  if (postsCache && Date.now() - postsCache.at < 5 * 60_000) return postsCache.posts
  // The same two sources as the blog page (app/blog/page.tsx): the CMS posts, then the posts kept in code.
  const cms = (await getPublishedPosts()).map((p) => ({
    title: p.title, excerpt: p.excerpt, category: p.category, url: `${SITE_URL}/blog/${p.slug}`, published: p.published_at,
  }))
  const inCode = codePosts.map((p) => ({
    title: p.title, excerpt: p.excerpt, category: p.category, url: `${SITE_URL}/blog/${p.slug}`,
    published: new Date(p.date).toISOString(),
  }))
  const posts = [...cms, ...inCode].sort((a, b) => (b.published ?? '').localeCompare(a.published ?? ''))
  postsCache = { at: Date.now(), posts }
  return posts
}

const json = (value: unknown) => ({ content: [{ type: 'text' as const, text: JSON.stringify(value) }] })
const readOnly = { readOnlyHint: true, openWorldHint: false }
const categoryKeys = Object.keys(WORK_CATEGORIES) as [WorkCategory, ...WorkCategory[]]

function buildServer() {
  const server = new McpServer({ name: 'ladyprowess.com', version: '1.0.0' })

  server.registerTool('list_work_categories', {
    title: 'List work categories',
    description: 'Lists the categories of Ngozi\'s work that search_work can filter on, with what each one holds.',
    annotations: readOnly,
  }, async () => json(WORK_CATEGORIES))

  server.registerTool('search_work', {
    title: 'Search Ngozi\'s work',
    description: 'Searches Ngozi\'s products, websites, writing, courses, case studies, Python tools and clients. '
      + 'Send only the filters the visitor named. Leave query out to list a whole category. '
      + 'If nothing matches, drop the category or use fewer words. Each result has an id for get_work_item and a link.',
    inputSchema: {
      query: z.string().max(120).optional().describe('Words to look for, such as "payments", "Python" or "documentation".'),
      category: z.enum(categoryKeys).optional().describe('One category from list_work_categories. Leave out to search all.'),
      limit: z.number().int().min(1).max(25).optional().describe('How many results to return. Default 12.'),
    },
    annotations: readOnly,
  }, async ({ query, category, limit }) => json(searchWork(query, category, limit ?? 12)))

  server.registerTool('get_work_item', {
    title: 'Get one piece of work',
    description: 'Returns the full details of one item from search_work by its id: what she did, the stack and the link.',
    inputSchema: { id: z.string().max(80).describe('The id search_work returned.') },
    annotations: readOnly,
  }, async ({ id }) => {
    const item = getWorkItem(id)
    return item ? json(item) : { content: [{ type: 'text' as const, text: 'No work item has that id. Call search_work first.' }], isError: true }
  })

  server.registerTool('get_services', {
    title: 'Get services',
    description: 'Lists the services Ngozi offers clients, the problem each one solves, what it includes and where to see proof.',
    annotations: readOnly,
  }, async () => json(servicesSummary()))

  server.registerTool('get_profile', {
    title: 'Get profile',
    description: 'Returns Ngozi\'s professional profile: headline, availability, experience, skills, achievements, awards, '
      + 'certifications, education, her ventures and how to contact her or read her CV.',
    annotations: readOnly,
  }, async () => json(profileSummary()))

  server.registerTool('search_blog', {
    title: 'Search the blog',
    description: 'Searches the articles on Ngozi\'s blog by words in the title, summary or category, newest first. '
      + 'Leave query out for the latest articles. If nothing matches, try one broader word.',
    inputSchema: {
      query: z.string().max(120).optional().describe('Words to look for, such as "AI agents" or "crypto".'),
      limit: z.number().int().min(1).max(25).optional().describe('How many articles to return. Default 8.'),
    },
    annotations: readOnly,
  }, async ({ query, limit }) => {
    const words = (query ?? '').toLowerCase().split(/\s+/).filter((w) => w.length > 1)
    const posts = (await blogPosts()).filter((p) => {
      const text = `${p.title} ${p.excerpt} ${p.category}`.toLowerCase()
      return words.length === 0 || words.some((w) => text.includes(w))
    })
    return json(posts.slice(0, limit ?? 8))
  })

  return server
}

export async function POST(request: Request) {
  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown'
  if (limited(ip)) return new Response('Too many requests', { status: 429, headers: { 'Retry-After': '60' } })
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) return new Response('Request too large', { status: 413 })

  const server = buildServer()
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined })
  await server.connect(transport)
  return transport.handleRequest(request)
}

const notAllowed = () => new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } })
export const GET = notAllowed
export const DELETE = notAllowed
