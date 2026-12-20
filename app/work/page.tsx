import type { Metadata } from 'next'
import WorkView from '@/components/work/WorkView'

const description = 'Explore AI videos, prompt examples, documentation, websites, digital products, training, Python tools and brand case studies by Ngozi Peace Unegbu.'

export const metadata: Metadata = {
  title: 'Work',
  description,
  alternates: { canonical: '/work' },
  openGraph: { title: 'Work | Lady Prowess', description, url: '/work', images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image', title: 'Work | Lady Prowess', description, images: ['/opengraph-image'] },
}

export default function Page() {
  return <WorkView />
}
