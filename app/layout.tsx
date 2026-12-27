import './globals.css'
import type { Metadata } from 'next'
import { Antic, Arvo, Cabin, Caveat, Dancing_Script } from 'next/font/google'
import Navigation from '@/components/Navigation'
import { SITE_NAME, SITE_URL } from '@/utils/site'

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-caveat-face',
  display: 'swap',
})
const antic = Antic({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-antic-face',
  display: 'swap',
})
const arvo = Arvo({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-arvo-face',
  display: 'swap',
})
const cabin = Cabin({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-cabin-face',
  display: 'swap',
})
const dancing = Dancing_Script({
  subsets: ['latin'],
  weight: '500',
  variable: '--font-dancing-face',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Kayla Brown - Developer',
    template: '%s · Kayla Brown',
  },
  description:
    "Kayla Brown's portfolio: software development, education, publications, and selected projects.",
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'Kayla Brown - Developer',
    description:
      "Kayla Brown's portfolio: software development, education, publications, and selected projects.",
  },
  twitter: {
    card: 'summary',
    title: 'Kayla Brown - Developer',
    description:
      "Kayla Brown's portfolio: software development, education, publications, and selected projects.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${caveat.variable} ${antic.variable} ${arvo.variable} ${cabin.variable} ${dancing.variable}`}
    >
      <body className="font-cabin antialiased">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navigation />
        <main id="main-content">{children}</main>
      </body>
    </html>
  )
}
