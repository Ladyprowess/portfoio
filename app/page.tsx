import type { Metadata } from 'next'
import HomePage from '@/components/home/HomePage'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  description: 'Explore Ngozi Peace Unegbu’s AI videos, prompt engineering, technical documentation, websites, digital products, Python automation, training and product marketing.',
}

export default function Home() {
  return <HomePage />
}
