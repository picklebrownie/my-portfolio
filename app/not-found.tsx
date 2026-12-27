import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you requested could not be found.',
  openGraph: {
    title: 'Page not found · Kayla Brown',
    description: 'The page you requested could not be found.',
  },
}

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-linear-to-b from-purple-50 to-purple-100 pt-24">
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center px-6 text-center">
        <p className="font-dancing text-2xl text-purple-800">404</p>
        <h1 className="mt-3 font-caveat text-5xl text-purple-950 md:text-6xl">
          This page wandered off
        </h1>
        <p className="mt-6 max-w-xl font-antic text-base leading-relaxed text-slate-800">
          The link may be outdated, or the page may have moved. You can head
          back home or send a note if you were trying to get in touch.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="cta-button button-purple font-caveat text-2xl text-white"
          >
            back home
          </Link>
          <Link
            href="/contact"
            className="cta-button button-pink font-caveat text-2xl text-white"
          >
            contact me
          </Link>
        </div>
      </div>
      <Footer tone="contact" />
    </div>
  )
}
