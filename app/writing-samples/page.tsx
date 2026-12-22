import type { Metadata } from 'next'
import SamplesPage from '@/components/samples/SamplesPage'

const description = 'Writing samples by Ngozi Peace Unegbu: technical writing, website copy, campaigns, social media content, articles and product copy for fintech, Web3, SaaS and B2B teams.'

export const metadata: Metadata = {
  title: 'Writing samples',
  description,
  alternates: { canonical: '/writing-samples' },
  openGraph: { title: 'Writing samples | Lady Prowess', description, url: '/writing-samples', images: ['/opengraph-image'] },
}

export default function Page() {
  return <SamplesPage />
}
