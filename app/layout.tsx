import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Matias Terceros Pett — Marketing, Strategy, Design & Art',
    template: '%s — Matias Terceros Pett',
  },
  description:
    'Portfolio of Matias Terceros Pett, a multidisciplinary marketing and creative strategist working across commercial strategy, branding, design, art direction and luxury.',
  applicationName: 'Matias Terceros Pett',
  authors: [{ name: 'Matias Terceros Pett' }],
  creator: 'Matias Terceros Pett',
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    title: 'Matias Terceros Pett — When Strategy Meets Imagination',
    description:
      'Marketing, commercial strategy, creative direction and art. The portfolio of Matias Terceros Pett — Lord Hades.',
    images: [{ url: '/images/david-black-marble.jpg', width: 1500, height: 1150 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Matias Terceros Pett — When Strategy Meets Imagination',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} bg-background`}>
      <body className="antialiased">
        <a
          href="#main"
          className="eyebrow sr-only z-[60] bg-bone px-4 py-3 text-night focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
