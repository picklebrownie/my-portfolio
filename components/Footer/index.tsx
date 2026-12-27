import { socials } from '@/utils/socials'
import { cn } from '@/utils/utils'

const tones = {
  home: {
    text: 'text-purple-950',
    icon: 'text-purple-950 hover:text-purple-800',
  },
  education: {
    text: 'text-red-900',
    icon: 'text-red-900 hover:text-orange-600',
  },
  projects: {
    text: 'text-neutral-800',
    icon: 'text-neutral-800 hover:text-neutral-950',
  },
  publications: {
    text: 'text-neutral-300',
    icon: 'text-neutral-300 hover:text-neutral-50',
  },
  contact: {
    text: 'text-purple-950',
    icon: 'text-purple-950 hover:text-purple-800',
  },
} as const

export type FooterTone = keyof typeof tones

export default function Footer({ tone = 'home' }: { tone?: FooterTone }) {
  const colors = tones[tone]

  return (
    <footer className="mx-auto max-w-5xl">
      <div className="mx-auto flex flex-col items-center gap-6 px-6 py-12 sm:flex-row sm:justify-between md:px-12">
        <div className="flex justify-center gap-6 sm:order-2">
          {socials.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(colors.icon)}
            >
              <span className="sr-only">{item.name}</span>
              <item.icon
                className="size-6 transition duration-300 ease-in-out hover:scale-125"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
        <div className="sm:order-1">
          <p className={cn('text-center text-xs leading-5', colors.text)}>
            © {new Date().getFullYear()} Created by Kayla.
          </p>
        </div>
      </div>
    </footer>
  )
}
