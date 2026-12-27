import Image from 'next/image'
import { ScissorsIcon, CheckBadgeIcon } from '@heroicons/react/20/solid'

const features = [
  {
    name: 'Premise-',
    description:
      'A digital journey into a charming small-town salon. Explore this Made-Up Salon through a beautiful and thoughtful UI designed to provide information and invite users to book an appointment.',
    icon: ScissorsIcon,
  },
  {
    name: 'Technologies-',
    description:
      'Built with Next.js, TypeScript, and Tailwind CSS, hosted on Vercel.',
    icon: CheckBadgeIcon,
  },
]

export default function MadeUpSalon() {
  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
        <div className="lg:pt-4 lg:pr-8">
          <div className="lg:max-w-lg">
            <h2 className="font-dancing text-xl leading-7 font-semibold text-yellow-700">
              TypeScript
            </h2>
            <p className="mt-2 font-arvo text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Made-Up Salon
            </p>
            <dl className="mt-10 max-w-xl space-y-8 text-base leading-7 text-gray-700 lg:max-w-none">
              {features.map((feature) => (
                <div key={feature.name} className="relative pl-9">
                  <dt className="inline font-dancing text-xl font-semibold text-gray-900">
                    <feature.icon
                      className="absolute top-1 left-1 size-5 text-yellow-700"
                      aria-hidden="true"
                    />
                    {feature.name}
                  </dt>{' '}
                  <dd className="inline font-cabin">{feature.description}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12 flex w-full max-w-xl flex-row items-center justify-start space-x-4">
              <a
                href="https://github.com/picklebrownie/next-made-up-salon"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2.5 font-cabin text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 transition duration-300 ease-in-out ring-inset hover:scale-105 hover:bg-gray-50"
              >
                Repository
              </a>
              <a
                href="https://made-up-salon.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-yellow-700 px-4 py-2.5 font-dancing text-lg font-semibold text-white shadow-xs transition duration-300 ease-in-out hover:scale-105 hover:bg-yellow-600"
              >
                Live Demo
              </a>
            </div>
          </div>
        </div>
        <a
          href="https://made-up-salon.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/made-up-salon.webp"
            alt="Screenshot of the Made-Up Salon homepage"
            className="w-full max-w-none rounded-xl shadow-xl ring-1 ring-gray-400/10 md:-ml-4 md:w-3xl lg:ml-0 lg:w-228 lg:transition lg:duration-300 lg:ease-in-out lg:hover:scale-110"
            width={1600}
            height={831}
            sizes="(min-width: 1024px) 57rem, (min-width: 768px) 48rem, 100vw"
          />
        </a>
      </div>
    </div>
  )
}
