import type { Metadata } from 'next'
import Wrap2026 from '@/components/wrap/Wrap2026'

const description = 'Ngozi Peace Unegbu’s 2026 in review. A year of answered prayers: a new job after a hard 2025, launching KivoraPay, directing AI films, and family milestones at home.'

export const metadata: Metadata = {
  title: '2026 in review',
  description,
  alternates: { canonical: '/2026' },
  openGraph: { title: '2026 in review | Lady Prowess', description, url: '/2026', images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image', title: '2026 in review | Lady Prowess', description },
}

export default function Page() {
  return <Wrap2026 />
}
