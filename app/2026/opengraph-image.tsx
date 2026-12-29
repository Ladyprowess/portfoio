import { ImageResponse } from 'next/og'
import { OG_SIZE, ogFonts } from '@/lib/og/card'

export const runtime = 'nodejs'
export const alt = '2026 in review, by Ngozi Peace Unegbu'
export const size = OG_SIZE
export const contentType = 'image/png'

const mono = { fontFamily: 'JetBrains Mono', fontWeight: 700, letterSpacing: 2.4, textTransform: 'uppercase' as const }

/** The share card for /2026: the year set huge and faint, the page's title and opening line over it. */
export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#F9F9FB', color: '#121212', fontFamily: 'Newsreader', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: -30, bottom: -120, display: 'flex', fontFamily: 'Newsreader', fontWeight: 600, fontSize: 470, lineHeight: 1, letterSpacing: -24, color: '#E7EAF0' }}>2026</div>
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', padding: '72px 80px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', width: 46, height: 3, background: '#2563EB' }} />
            <div style={{ ...mono, display: 'flex', fontSize: 21, color: '#2563EB' }}>Year in review</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26, maxWidth: 760 }}>
            <div style={{ display: 'flex', fontWeight: 600, fontSize: 96, lineHeight: 1, letterSpacing: -3 }}>2026 in review.</div>
            <div style={{ display: 'flex', fontWeight: 400, fontSize: 34, lineHeight: 1.35, color: '#4B5563' }}>It wasn’t a perfect year, but it was a good year. A year of answered prayers, growth, family and progress.</div>
          </div>
          <div style={{ ...mono, display: 'flex', fontSize: 19, color: '#6B7280' }}>Lady Prowess · ladyprowess.com/2026</div>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  )
}
