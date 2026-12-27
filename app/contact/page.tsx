import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import ContactForm from '@/app/contact/ContactForm'
import { CONTACT_EMAIL } from '@/utils/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Kayla Brown about legacy PHP, new web applications, APIs, or a general question.',
  openGraph: {
    title: 'Contact · Kayla Brown',
    description:
      'Get in touch with Kayla Brown about legacy PHP, new web applications, APIs, or a general question.',
  },
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>
}) {
  const { topic } = await searchParams

  return (
    <div className="min-h-screen bg-linear-to-b from-purple-50 via-white to-purple-100 pt-20">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 pb-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <section>
          <p className="font-dancing text-2xl text-purple-800">Say hello</p>
          <h1 className="mt-2 font-caveat text-5xl text-purple-950 md:text-6xl">
            Let&apos;s talk about your next project
          </h1>
          <p className="mt-6 max-w-xl font-antic text-base leading-relaxed text-slate-800">
            Share a little about the work you have in mind. I read every note
            and will reply by email. If you prefer, you can also write me
            directly.
          </p>
          <p className="mt-6 font-antic text-base text-slate-800">
            Email:{' '}
            <a
              className="font-semibold text-purple-900 underline decoration-purple-300 underline-offset-4 hover:text-purple-950"
              href={`mailto:${CONTACT_EMAIL}`}
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </section>

        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-purple-100 md:p-8">
          <h2 className="mb-6 font-caveat text-3xl text-purple-950">
            Send a message
          </h2>
          <ContactForm topic={topic} />
        </section>
      </div>
      <Footer tone="contact" />
    </div>
  )
}
