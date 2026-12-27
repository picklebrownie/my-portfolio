'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { socials } from '@/utils/socials'
import { usePathname } from 'next/navigation'

const navigation = [
  { name: 'Education', href: '/education' },
  { name: 'Publications', href: '/publications' },
  { name: 'Projects', href: '/projects' },
  { name: 'Contact', href: '/contact' },
]

function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

enum ScrollDirection {
  up = 'up',
  down = 'down',
}

export default function Navigation() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrollDir, setScrollDir] = useState(ScrollDirection.up)
  const menuId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let previousScrollYPosition = window.scrollY
    const threshold = 60

    const updateScrollDirection = () => {
      if (open) return
      const currentScrollYPosition = window.scrollY
      if (
        Math.abs(currentScrollYPosition - previousScrollYPosition) > threshold
      ) {
        const scrollingDown =
          currentScrollYPosition > previousScrollYPosition &&
          !(previousScrollYPosition > 0 && currentScrollYPosition === 0) &&
          !(currentScrollYPosition > 0 && previousScrollYPosition === 0)
        setScrollDir(scrollingDown ? ScrollDirection.down : ScrollDirection.up)
        previousScrollYPosition =
          currentScrollYPosition > 0 ? currentScrollYPosition : 0
      }
    }

    const onScroll = () => window.requestAnimationFrame(updateScrollDirection)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  useEffect(() => {
    if (!open) return

    const drawer = drawerRef.current
    const previouslyFocused = document.activeElement as HTMLElement | null
    const focusableSelector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

    const focusables = () => {
      const items = Array.from(
        drawer?.querySelectorAll<HTMLElement>(focusableSelector) ?? []
      )
      if (buttonRef.current) items.unshift(buttonRef.current)
      return items
    }

    drawer?.querySelector<HTMLElement>(focusableSelector)?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const items = focusables()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    const menuButton = buttonRef.current
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      previouslyFocused?.focus()
      menuButton?.focus()
    }
  }, [open])

  return (
    <nav aria-label="Primary">
      {open ? (
        <button
          type="button"
          tabIndex={-1}
          className="fixed inset-0 z-10 bg-purple-950/30"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      ) : null}
      <div
        className={classNames(
          open
            ? 'top-4 left-44'
            : scrollDir === 'up'
              ? 'top-4 left-4'
              : '-top-16 left-4',
          'fixed z-30 transition-all duration-700 ease-in-out motion-reduce:transition-none'
        )}
      >
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="relative inline-flex size-11 items-center justify-center rounded-md bg-white/80 p-2 text-purple-950 shadow-sm ring-1 ring-purple-200 transition duration-300 ease-in-out hover:bg-white"
          aria-expanded={open}
          aria-controls={menuId}
        >
          <span className="sr-only">
            {open ? 'Close main menu' : 'Open main menu'}
          </span>
          {open ? (
            <XMarkIcon className="block size-7" aria-hidden="true" />
          ) : (
            <Bars3Icon className="block size-7" aria-hidden="true" />
          )}
        </button>
      </div>
      <div
        ref={drawerRef}
        id={menuId}
        hidden={!open}
        inert={!open}
        className={classNames(
          open ? 'left-0' : '-left-48',
          'fixed top-0 z-20 h-full w-48 bg-linear-to-t from-purple-200 to-purple-50 shadow-xl transition-all duration-700 ease-in-out motion-reduce:transition-none'
        )}
      >
        <div className="flex h-full flex-col justify-between space-y-1 overflow-y-auto pt-4 pr-6 pb-3 pl-4">
          <div>
            <div className="pb-2 font-caveat text-4xl text-purple-950">
              <Link href="/" onClick={() => setOpen(false)}>
                Something
              </Link>
            </div>
            <div>
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={classNames(
                    pathname === item.href
                      ? 'text-purple-900'
                      : 'text-purple-950 hover:text-purple-800',
                    'block rounded-md px-3 py-2 font-antic text-base font-medium'
                  )}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col pt-8 pl-2">
            <div className="font-antic text-purple-950">Your developer,</div>
            <div className="flex -rotate-6 justify-end pr-2 pb-8 font-caveat text-2xl text-purple-900 drop-shadow-purple-600">
              Kayla
            </div>
            <div className="flex justify-center space-x-4 pb-6">
              {socials.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-900 hover:text-purple-950"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon
                    className="size-6 transition duration-300 ease-in-out hover:scale-125"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
