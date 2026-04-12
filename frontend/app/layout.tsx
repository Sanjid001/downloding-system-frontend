import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import '../styles/advanced-animations.css'
import { AppShell } from '@/components/app-shell'

export const metadata: Metadata = {
  title: 'CYGNOVA Nexus Studio - Advanced AI Command Center',
  description: 'Supercharged AI studio for downloads, dubbing, system intelligence, and advanced command control.',
}

export const viewport: Viewport = {
  themeColor: '#1a1a2e',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const enableAnalytics = process.env.NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS === "true"

  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AppShell>{children}</AppShell>
        {enableAnalytics ? <Analytics /> : null}
      </body>
    </html>
  )
}
