import Image from 'next/image'

const columns = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Work', href: '/work' },
      { label: 'AI Video Producer', href: '/ai-video-producer' },
      { label: 'Docs', href: '/docs' },
      { label: 'Writing samples', href: '/writing-samples' },
      { label: 'Services', href: '/services' },
      { label: 'About', href: '/about' },
      { label: 'CV', href: '/recruiter' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
  {
    title: 'Businesses',
    links: [
      { label: 'Prowess Digital Solutions', href: 'https://www.prowessdigitalsolutions.com' },
      { label: 'Kivora Pay', href: 'https://kivorapay.com/' },
      { label: 'Dritchwear', href: 'https://dritchwear.com/shop' },
    ],
  },
  {
    title: 'More',
    links: [
      { label: 'Media', href: '/media' },
      { label: 'Awards', href: '/awards' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    title: "Let's Connect",
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/peace-ngozi-okafor' },
      { label: 'X', href: 'https://x.com/ladyprowess' },
      { label: 'Instagram', href: 'https://www.instagram.com/ladyprowess_' },
      { label: 'Email', href: 'mailto:hello@ladyprowess.com' },
    ],
  },
]


export default function Footer() {
  return (
    <footer className="border-t border-ink-border bg-surface pb-6 pt-10">
      <div className="w-[90%] max-w-[1560px] mx-auto">
        {/* Phones: link lists in two columns, with the logo and blurb across the top */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 border-b border-ink-border pb-8 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr] lg:gap-8">
          <div className="col-span-2 lg:col-span-1">
            <Image src="/Logo-blue.png" alt="Lady Prowess" width={170} height={44} className="site-logo h-8 w-auto" />
            <p className="mt-5 max-w-xs text-[0.88rem] leading-[1.8] text-muted">
              AI strategist, product builder, and technical writer working at the intersection of
              AI, technology, and business.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-3 font-head text-xs font-bold uppercase tracking-[0.14em] text-parchment">
                {col.title}
              </p>
              <ul className="flex flex-col gap-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.href.startsWith('http') || l.href.startsWith('mailto') ? '_blank' : undefined}
                      rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="font-body text-sm leading-6 text-parchment/75 transition-colors duration-200 hover:text-primary"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-body text-[0.72rem] tracking-[0.04em] text-muted">
            © 2026 Ngozi Peace Unegbu. All rights reserved.
          </span>
          <span className="font-body text-[0.72rem] tracking-[0.04em] text-muted">
            Digital Headquarters
          </span>
        </div>
      </div>
    </footer>
  )
}
