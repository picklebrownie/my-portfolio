import type { Metadata } from 'next'
import Image from 'next/image'
import Infinity from '@/components/icons/Infinity'
import Calculator from '@/components/icons/Calculator'
import Footer from '@/components/Footer'
import CtaLink from '@/components/CtaLink'
import BookFade from './BookFade'
import ScrollLock from './ScrollLock'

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
    <>
      <ScrollLock />
      <div className="fixed inset-x-0 top-0 z-0 h-lvh w-full overflow-hidden bg-teal-600">
        <div className="hidden h-[70svh] lg:flex" />
        <div className="flex h-svh w-full items-center">
          <div className="relative w-full self-end">
            <BookFade>
              <div className="relative mb-44 h-[42svh] overflow-hidden md:mb-0 md:h-[50svh] lg:h-svh">
                <Image
                  src="/book.webp"
                  alt=""
                  fill
                  sizes="100vw"
                  preload
                  fetchPriority="high"
                  className="object-contain object-bottom pb-4 opacity-75 lg:object-fill"
                />
              </div>
            </BookFade>
            <div className="hidden md:block">
              <Footer tone="publications" />
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 z-10 h-12 w-[min(72vw,420px)] overflow-hidden lg:hidden"
        >
          <div className="absolute top-0 right-0 size-[420px] bg-[radial-gradient(circle_420px_at_100%_0%,rgb(132_196_196/0.72)_0%,rgb(132_196_196/0)_420px)]" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 z-10 hidden size-[520px] bg-[radial-gradient(circle_520px_at_100%_0%,rgb(132_196_196/0.72)_0%,rgb(132_196_196/0)_520px)] lg:block"
        />
      </div>
      <BookFade>
        <div className="relative z-10 flex h-svh w-full overflow-y-auto overscroll-y-contain p-12 md:justify-center lg:items-center">
          <div>
            <h1 className="relative pb-16 text-center font-caveat text-6xl text-neutral-100 lg:-mt-16 lg:-ml-8 lg:pb-0 lg:text-start lg:text-8xl">
              <span className="bg-teal-600">Publications</span>
            </h1>
            <div className="flex flex-col gap-12 pb-12 md:max-w-3xl md:pb-96 lg:max-w-5xl lg:flex-row lg:pb-0">
              <article className="flex flex-col items-center justify-between gap-8 rounded-2xl bg-slate-50/20 p-8 shadow-lg backdrop-blur-sm md:mt-16 md:pr-16 md:pl-12 lg:px-8">
                <Infinity width={72} height={72} aria-hidden="true" />
                <div className="flex flex-col items-center justify-between gap-8">
                  <h2 className="font-caveat text-2xl font-semibold lg:w-fit lg:text-center">
                    E-Z Sequence
                  </h2>
                  <p className="text-justify font-antic text-base">
                    I derive the E-Z Sequence and provide a proof of
                    correctness. Applications of the E-Z Sequence include
                    calculating primes. When the E-Z Sequence is compared to
                    itself at every value of z, we are able to find every
                    natural divisor of every natural number. I wrote this
                    publication while studying the Theory of Computation.
                  </p>
                  <CtaLink
                    href="/E_Z_Sequence.pdf"
                    variant="teal"
                    external
                    className="button-publications"
                  >
                    read the paper
                  </CtaLink>
                </div>
              </article>
              <article className="flex flex-col items-center justify-between gap-8 rounded-2xl bg-slate-50/20 p-8 backdrop-blur-sm md:mb-16 md:pr-16 md:pl-12 lg:px-8">
                <Calculator width={72} height={72} aria-hidden="true" />
                <div className="flex flex-col items-center justify-between gap-8">
                  <h2 className="text-center font-caveat text-2xl font-semibold lg:w-fit">
                    Turing Machine to Compute Binary Carry Sequence
                  </h2>
                  <p className="text-justify font-antic text-base">
                    Despite the fact that the Binary Carry sequence appears to
                    be a relevant and valuable sequence, little research has
                    been conducted towards the applications of the sequence to
                    practical mathematical problems. We have created a Turing
                    machine that accurately computes each value of the Binary
                    Carry sequence. We are optimistic that the development of
                    this Turing machine will assist and promote further research
                    on the topic and prompt new discoveries in the math world.
                  </p>
                  <CtaLink
                    href="/Turing_Machine_to_Compute_Binary_Carry_Sequence.pdf"
                    variant="teal"
                    external
                    className="button-publications"
                  >
                    read the paper
                  </CtaLink>
                </div>
              </article>
            </div>
            <div className="md:hidden">
              <Footer tone="publications" />
            </div>
          </div>
        </div>
      </BookFade>
    </>
  )
}
