import type { Metadata } from 'next'
import Script from 'next/script'

// The return page of the chat's web sign ins (OpenRouter, TensorPass). The popup lands here, the SDK's script
// hands the result back to the page that opened it and closes the popup. It does nothing else.
export const metadata: Metadata = { title: 'Signing in', robots: { index: false, follow: false } }

export default function Page() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center text-muted">
      <p>Finishing your sign in. This window closes on its own.</p>
      <Script src="https://cdn.jsdelivr.net/npm/@tensorpass/aiconnect-elements@0.1.27/dist/aiconnect-callback.js"
        strategy="afterInteractive" />
    </main>
  )
}
