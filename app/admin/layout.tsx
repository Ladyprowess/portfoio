import type { Metadata, Viewport } from 'next'
import AdminAppRegister from '@/components/AdminAppRegister'
import AdminShell from '@/components/admin/AdminShell'

// Only the admin advertises the installable app, so "Add to Home Screen" from
// any /admin page installs the dashboard, never the public site.
export const metadata: Metadata = {
  title: 'Admin',
  manifest: '/admin.webmanifest',
  robots: { index: false, follow: false },
  appleWebApp: { capable: true, title: 'LP Admin', statusBarStyle: 'default' },
  // Setting `icons` here replaces the root's app/icon.png, so the favicon has to be listed again.
  icons: { icon: '/icon.png', apple: '/admin-app/apple-touch-icon.png' },
}

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>
    <AdminAppRegister />
    <AdminShell>{children}</AdminShell>
  </>
}
