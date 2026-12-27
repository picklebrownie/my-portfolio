import Link from 'next/link'
import { cn } from '@/utils/utils'

const variants = {
  pink: 'button-pink',
  purple: 'button-purple',
  blue: 'button-blue',
  teal: 'button-teal',
} as const

export default function CtaLink({
  href,
  children,
  variant = 'pink',
  className,
  external = false,
}: {
  href: string
  children: React.ReactNode
  variant?: keyof typeof variants
  className?: string
  external?: boolean
}) {
  const classes = cn(
    'cta-button font-caveat text-2xl text-white transition duration-300 ease-in-out hover:scale-110',
    variants[variant],
    className
  )

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  )
}
