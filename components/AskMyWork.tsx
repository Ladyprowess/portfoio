'use client'

// "Ask about my work": a chat popup where a visitor asks about Ngozi's work and their own AI answers, through
// TensorPass AI Connect (https://github.com/tensorpass/aiconnect). It is the SDK's Web Components build, since
// the SDK's React package needs React 19 and this site runs React 18. The answers come only from the tools in
// app/api/mcp/route.ts. Left off the admin pages, which hold private data.

import Script from 'next/script'
import { usePathname } from 'next/navigation'

// Pinned to one release, so an SDK update never changes the live site without a deploy.
const ELEMENTS_SRC = 'https://cdn.jsdelivr.net/npm/@tensorpass/aiconnect-elements@0.1.27/dist/aiconnect-elements.js'
// The site key is public by design (it grants no access), so the live key is the fallback when the env is unset.
const SITE_KEY = process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY || 'tpk_FzE_r_-R9ns3XeOrx_JuzNp9'

const SYSTEM = [
  'You are the assistant on the portfolio of Ngozi Peace Unegbu, known as Lady Prowess. Visitors are recruiters,',
  'clients and readers who want to know what she has done and whether she fits their need.',
  'Answer only from the results of your tools; never guess or add work, numbers or clients the tools do not give.',
  'Start with search_work, get_profile or get_services, whichever fits the question. Use search_blog for articles.',
  'Send only the filters the visitor named, and if a search finds nothing, broaden it once before saying so.',
  'Refer to her as Ngozi, keep answers short, and link to the page or project each fact comes from.',
  'When a visitor wants to hire or work with her, give hello@ladyprowess.com and the CV link from get_profile.',
].join(' ')

const SUGGESTIONS = ['What has Ngozi built with AI?', 'Which services does she offer?', 'Show me her technical writing']

const TOOL_LABELS = {
  list_work_categories: 'Reading the work categories',
  search_work: 'Searching her work',
  get_work_item: 'Opening the project',
  get_services: 'Reading her services',
  get_profile: 'Reading her profile',
  search_blog: 'Searching the blog',
}

export default function AskMyWork() {
  const pathname = usePathname()
  if (['/admin', '/compose', '/aiconnect'].some((p) => pathname?.startsWith(p))) return null

  return (
    <>
      <Script src={ELEMENTS_SRC} strategy="afterInteractive" data-site-key={SITE_KEY}
        data-sign-in-callback="/aiconnect/callback" />
      <aiconnect-chat
        variant="popup"
        mcp="/api/mcp"
        heading="Ask about my work"
        intro="What would you like to know about Ngozi's work?"
        placeholder="Ask about Ngozi's work"
        system={SYSTEM}
        suggestions={JSON.stringify(SUGGESTIONS)}
        tool-labels={JSON.stringify(TOOL_LABELS)}
        credit=""
      />
    </>
  )
}
