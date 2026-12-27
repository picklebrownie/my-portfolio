import type { Metadata } from 'next'
import Image from 'next/image'
import DottedFile from '@/components/icons/DottedFile'
import Plug from '@/components/icons/Plug'
import Application from '@/components/icons/Application'
import QuoteIcon from '@/components/icons/Quote'
import Footer from '@/components/Footer'
import CtaLink from '@/components/CtaLink'
import LightbulbAnimation from '@/components/LightbulbAnimation'
import TechMarquee from '@/components/TechMarquee'

export const metadata: Metadata = {
  title: 'Home',
  description:
    'Software development is my career. People are my passion. Explore services, projects, and ways to get in touch.',
  openGraph: {
    title: 'Home · Kayla Brown',
    description:
      'Software development is my career. People are my passion. Explore services, projects, and ways to get in touch.',
  },
}

export default function Home() {
  return (
    <div className="home-body">
      <div className="flex min-h-screen flex-col items-center justify-between text-center">
        <div className="flex w-full flex-col items-center justify-between bg-hanging-plant-mobile bg-contain bg-center bg-no-repeat bg-origin-padding md:bg-right lg:min-h-screen lg:bg-hanging-plant lg:px-12 xl:px-32">
          <section className="flex w-full flex-col items-center justify-between bg-linear-to-b from-slate-50 to-transparent px-12 pt-20 pb-32 md:min-w-full md:px-24 md:pt-48 lg:bg-transparent lg:from-transparent">
            <h1 className="relative flex pb-24 font-caveat text-6xl text-purple-950 md:w-full md:pb-8 md:text-start lg:-ml-12 lg:pt-28 lg:pb-24 lg:text-7xl xl:text-8xl">
              let&apos;s create something
            </h1>

            <div className="flex w-full flex-col items-center justify-between md:flex-row md:gap-24 md:pr-44 lg:items-end lg:justify-start lg:pr-0 xl:gap-40">
              <h2 className="relative mb-44 flex bg-gradient-radial from-slate-50 via-transparent to-transparent pt-8 text-center font-antic text-xl whitespace-nowrap text-slate-800 drop-shadow-lg md:mb-0 md:bg-transparent md:from-transparent md:pt-0 md:text-start md:leading-loose">
                Software development is my career. <br />
                People are my passion.
              </h2>

              <CtaLink href="/contact">contact me</CtaLink>
            </div>
          </section>
        </div>

        <TechMarquee />

        <section className="relative flex flex-col items-center justify-between px-8 pt-20 pb-24 lg:gap-6">
          <div className="relative w-fit">
            <LightbulbAnimation className="absolute -right-6 md:top-0 md:right-36" />
            <h2 className="relative py-12 font-caveat text-6xl text-purple-950 md:leading-10">
              <span className="md:pr-44">
                Evolve <strong>with</strong> <br />
              </span>
              <span className="md:pl-44">the web</span>
            </h2>
          </div>

          <p className="max-w-3xl pb-12 font-antic text-base leading-relaxed text-slate-800 md:leading-loose">
            Our predecessors used light bulbs and punch cards to pave the way
            towards a beautiful and rich future of secure and cost-effective
            custom web applications. Schedule a consult and we&apos;ll discuss
            how near that future may be for your latest idea or your oldest
            legacy application.
          </p>

          <div className="flex flex-col gap-12 md:max-w-3xl lg:max-w-4xl lg:flex-row">
            <article className="flex flex-col items-center justify-between gap-8 rounded-2xl bg-slate-50 p-8 shadow-xs md:flex-row md:items-start md:pr-16 md:pl-12 lg:flex-col lg:items-center lg:px-8">
              <DottedFile width={72} height={72} aria-hidden="true" />
              <div className="flex flex-col items-center justify-between gap-8">
                <h3 className="font-caveat text-2xl font-semibold text-purple-950 md:w-full md:text-start lg:w-fit lg:text-center">
                  Refactor Legacy PHP
                </h3>
                <p className="font-antic text-base text-slate-800 md:w-full md:text-start lg:text-center">
                  If your existing web application is outdated or running slow,
                  refactoring your code may be the right choice for you. With
                  over seven years experience managing and refactoring legacy
                  codebases, I can expertly navigate even the messiest of
                  codebases.
                </p>
                <CtaLink href="/contact?topic=Refactor%20Legacy%20PHP">
                  let&apos;s refactor
                </CtaLink>
              </div>
            </article>

            <article className="flex flex-col items-center justify-between gap-8 rounded-2xl bg-slate-50 p-8 shadow-xs md:flex-row md:items-start md:pr-16 md:pl-12 lg:flex-col lg:items-center lg:px-8">
              <Application width={72} height={72} aria-hidden="true" />
              <div className="flex flex-col items-center justify-between gap-8">
                <h3 className="font-caveat text-2xl font-semibold text-purple-950 md:w-full md:text-start lg:w-fit lg:text-center">
                  Build a Web Application
                </h3>
                <p className="font-antic text-base text-slate-800 md:w-full md:text-start lg:text-center">
                  So, you&apos;ve got an idea for an app? Partner with me and we
                  will turn your idea into reality. You will have total creative
                  control as your app is prototyped, developed, and deployed. I
                  stay informed with the latest development tools to ensure that
                  your app has the cutting edge designs, speeds, and security
                  you desire.
                </p>
                <CtaLink
                  href="/contact?topic=Build%20a%20Web%20Application"
                  variant="purple"
                >
                  let&apos;s create
                </CtaLink>
              </div>
            </article>

            <article className="flex flex-col items-center justify-between gap-8 rounded-2xl bg-slate-50 p-8 shadow-xs md:flex-row md:items-start md:pr-16 md:pl-12 lg:flex-col lg:items-center lg:px-8">
              <Plug width={72} height={72} aria-hidden="true" />
              <div className="flex flex-col items-center justify-between gap-8">
                <h3 className="font-caveat text-2xl font-semibold text-purple-950 md:w-full md:text-start lg:w-fit lg:text-center">
                  Create an API
                </h3>
                <p className="font-antic text-base text-slate-800 md:w-full md:text-start lg:text-center">
                  APIs enable applications to work together to perform specific
                  tasks by sharing data and executing pre-defined processes. If
                  you have data that you need to share with your customers or
                  other applications, creating an API may be the right choice
                  for you.
                </p>
                <CtaLink href="/contact?topic=Create%20an%20API" variant="blue">
                  let&apos;s innovate
                </CtaLink>
              </div>
            </article>
          </div>
        </section>

        <section className="relative mx-8 mb-24 flex flex-col items-center justify-between md:w-full md:flex-row md:items-end md:gap-12 md:px-24 lg:max-w-5xl lg:gap-24 lg:px-8">
          <div className="relative w-full">
            <div className="relative flex size-full flex-col items-center px-12 md:px-16">
              <Image
                alt="Artsy photo of books and a vase on a wooden shelf."
                width={250}
                height={150}
                sizes="250px"
                src="/quote-decor.webp"
                className="z-10 -mb-1 h-auto w-[250px]"
              />
            </div>
            <blockquote className="relative mb-12 flex flex-col md:mb-0">
              <div className="relative flex flex-col gap-4 rounded-[60px] bg-slate-50 p-12 shadow-xs">
                <QuoteIcon
                  width={84}
                  height={84}
                  className="absolute top-0 left-2"
                  aria-hidden="true"
                />
                <QuoteIcon
                  width={84}
                  height={84}
                  className="absolute right-2 bottom-0 rotate-180"
                  aria-hidden="true"
                />
                <p className="font-antic text-base text-slate-800">
                  Computer Science is no more about computers than astronomy is
                  about telescopes.
                </p>
                <footer className="font-caveat text-xl text-purple-950">
                  Edsger W. Dijkstra
                </footer>
              </div>
            </blockquote>
          </div>

          <blockquote className="relative flex w-full flex-col">
            <div className="relative flex flex-col gap-4 rounded-[60px] bg-slate-50 p-12 shadow-xs">
              <QuoteIcon
                width={84}
                height={84}
                className="absolute top-0 left-2"
                aria-hidden="true"
              />
              <QuoteIcon
                width={84}
                height={84}
                className="absolute right-2 bottom-0 rotate-180"
                aria-hidden="true"
              />
              <p className="font-antic text-base text-slate-800">
                Invention is the most important product of man&apos;s creative
                brain. The ultimate purpose is the complete mastery of mind over
                the material world, the harnessing of human nature to human
                needs.
              </p>
              <footer className="font-caveat text-xl text-purple-950">
                Nikola Tesla
              </footer>
            </div>
          </blockquote>
        </section>
      </div>
      <Footer tone="home" />
    </div>
  )
}
