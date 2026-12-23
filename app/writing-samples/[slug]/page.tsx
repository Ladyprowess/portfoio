import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { sampleTypes, type SampleKey } from '@/lib/writing-samples'
import { SocialContent, SocialCampaign, EmailMarketing, WebsiteCopy, MarketingCopy } from '@/components/samples/WritingSamples'

const pages: Record<SampleKey, () => JSX.Element> = {
  'social-media-content': SocialContent,
  'social-media-campaign': SocialCampaign,
  'email-marketing': EmailMarketing,
  'website-copy': WebsiteCopy,
  'marketing-copy': MarketingCopy,
}

export function generateStaticParams() {
  return sampleTypes.map(t => ({ slug: t.key }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const t = sampleTypes.find(x => x.key === params.slug)
  if (!t) return {}
  const path = `/writing-samples/${t.key}`
  return {
    title: `${t.label} samples`,
    description: t.summary,
    alternates: { canonical: path },
    openGraph: { title: `${t.label} samples | Lady Prowess`, description: t.summary, url: path, images: ['/opengraph-image'] },
  }
}

export default function Page({ params }: { params: { slug: string } }) {
  const View = pages[params.slug as SampleKey]
  if (!View) notFound()
  return <View />
}
