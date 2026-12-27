import type { Metadata } from 'next'
import Image from 'next/image'
import Infinity from '@/components/icons/Infinity'
import Calculator from '@/components/icons/Calculator'
import Footer from '@/components/Footer'
import CtaLink from '@/components/CtaLink'

export const metadata: Metadata = {
  title: 'Publications',
  description:
    'Undergraduate publications on the E-Z Sequence and a Turing machine for the Binary Carry sequence.',
  openGraph: {
    title: 'Publications · Kayla Brown',
    description:
      'Undergraduate publications on the E-Z Sequence and a Turing machine for the Binary Carry sequence.',
  },
}

export default function Publications() {
  return (
    <div className="relative min-h-screen bg-linear-to-b from-teal-800 to-teal-950">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42vh] opacity-40">
        <Image
          src="/book.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-contain object-bottom"
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col px-6 pt-24 pb-8">
        <h1 className="font-caveat text-6xl text-white lg:text-8xl">
          Publications
        </h1>
        <div className="mt-10 flex flex-col gap-12 lg:flex-row">
          <article className="flex flex-1 flex-col items-center gap-8 rounded-2xl bg-slate-50 p-8 shadow-lg">
            <Infinity width={72} height={72} aria-hidden="true" />
            <h2 className="text-center font-caveat text-2xl font-semibold text-teal-950">
              E-Z Sequence
            </h2>
            <p className="text-justify font-antic text-base text-slate-800">
              I derive the E-Z Sequence and provide a proof of correctness.
              Applications of the E-Z Sequence include calculating primes. When
              the E-Z Sequence is compared to itself at every value of z, we are
              able to find every natural divisor of every natural number. I
              wrote this publication while studying the Theory of Computation.
            </p>
            <CtaLink href="/E_Z_Sequence.pdf" variant="teal" external>
              read more
            </CtaLink>
          </article>

          <article className="flex flex-1 flex-col items-center gap-8 rounded-2xl bg-slate-50 p-8 shadow-lg">
            <Calculator width={72} height={72} aria-hidden="true" />
            <h2 className="text-center font-caveat text-2xl font-semibold text-teal-950">
              Turing Machine to Compute Binary Carry Sequence
            </h2>
            <p className="text-justify font-antic text-base text-slate-800">
              Despite the fact that the Binary Carry sequence appears to be a
              relevant and valuable sequence, little research has been conducted
              towards the applications of the sequence to practical mathematical
              problems. We have created a Turing machine that accurately
              computes each value of the Binary Carry sequence. We are
              optimistic that the development of this Turing machine will assist
              and promote further research on the topic and prompt new
              discoveries in the math world.
            </p>
            <CtaLink
              href="/Turing_Machine_to_Compute_Binary_Carry_Sequence.pdf"
              variant="teal"
              external
            >
              read more
            </CtaLink>
          </article>
        </div>
        <div className="mt-auto pt-16">
          <Footer tone="publications" />
        </div>
      </div>
    </div>
  )
}
