import type { Metadata } from 'next'
import MadeUpSalon from './madeupsalon'
import ImaginaryJam from './imaginaryjam'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected web projects, including Made-Up Salon and Imaginary Jam, with repository and live demo links.',
  openGraph: {
    title: 'Projects · Kayla Brown',
    description:
      'Selected web projects, including Made-Up Salon and Imaginary Jam, with repository and live demo links.',
  },
}

export default function Projects() {
  return (
    <div className="overflow-x-clip">
      <div className="relative isolate overflow-y-hidden pt-14">
        <div
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>
        <div className="py-24 sm:py-32 lg:pb-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="font-dancing text-4xl tracking-tight text-gray-900 sm:text-6xl">
                Portfolio Showcase
              </h1>
              <p className="mt-6 font-cabin text-lg leading-8 text-gray-700">
                Welcome to my portfolio showcase, where I present my ongoing
                work in the world of web development. Each project is a living
                document, continually evolving as I refine and enhance my
                skills. Check out the repository for this site by clicking the
                button below, or visit my GitHub profile to see my open source
                contributions and upcoming projects.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <a
                  href="https://github.com/picklebrownie/my-portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2.5 font-cabin text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 transition duration-300 ease-in-out ring-inset hover:scale-105 hover:bg-gray-50"
                >
                  Repository
                </a>
                <a
                  href="https://github.com/picklebrownie"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-linear-to-tr from-purple-800 to-pink-700 px-6 py-3 font-dancing text-xl font-semibold text-white shadow-xs transition duration-300 ease-in-out hover:scale-105"
                >
                  My GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative isolate overflow-x-visible overflow-y-hidden">
        <div className="overflow-x-visible overflow-y-hidden py-24 sm:py-32">
          <MadeUpSalon />
        </div>
      </div>
      <div className="relative isolate z-0 py-24 sm:py-32">
        <ImaginaryJam />
      </div>
      <Footer tone="projects" />
    </div>
  )
}
