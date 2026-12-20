import ServicesPage from '@/components/services/ServicesPage'

const description = 'Work with Ngozi Peace Unegbu on AI video production, prompt engineering, technical writing, websites, digital products, automation, training and marketing.'

export const metadata = {
  title: 'Services', description,
  alternates: { canonical: '/services' },
  openGraph: { title: 'Services | Lady Prowess', description, url: '/services', images: ['/opengraph-image'] },
}

export default function Page() {
  return <ServicesPage />
}
