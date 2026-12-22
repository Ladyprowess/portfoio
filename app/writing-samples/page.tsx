import type { Metadata } from 'next'
import { SamplesHub } from '@/components/samples/WritingSamples'

const description = 'Writing samples by Ngozi Peace Unegbu: social media content, social media campaigns, website copy, SEO articles and product and marketing copy.'

export const metadata: Metadata = {
  title: 'Writing samples',
  description,
  alternates: { canonical: '/writing-samples' },
  openGraph: { title: 'Writing samples | Lady Prowess', description, url: '/writing-samples', images: ['/opengraph-image'] },
}

export default function Page() {
  return <SamplesHub />
}
