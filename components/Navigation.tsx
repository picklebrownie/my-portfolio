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
  const [closing, setClosing] = useState(false)
  const [scrollDir, setScrollDir] = useState(ScrollDirection.up)
  const publicationsMenu = pathname === '/publications'
  const menuVisible = !open && !closing
  const menuButtonTone = publicationsMenu
    ? 'text-purple-950 hover:text-teal-950'
    : 'text-gray-500 hover:text-gray-900'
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
      if (buttonRef.current && !items.includes(buttonRef.current)) {
        items.unshift(buttonRef.current)
      }
      return items
    }

    drawer?.querySelector<HTMLElement>(focusableSelector)?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        setClosing(true)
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

  useEffect(() => {
    if (!closing) return
    const timeout = window.setTimeout(() => setClosing(false), 750)
    return () => window.clearTimeout(timeout)
  }, [closing])

  return (
    <nav aria-label="Primary">
      {open ? (
        <button
          type="button"
          tabIndex={-1}
          className="fixed inset-0 z-15 bg-transparent"
          aria-label="Close menu"
          onClick={() => {
            setOpen(false)
            setClosing(true)
          }}
        />
      ) : null}
      <div
        className={classNames(
          scrollDir === 'up' ? 'top-4 left-4' : '-top-16 left-4',
          menuVisible ? null : 'pointer-events-none',
          'fixed z-30 transition-[top] duration-700 ease-in-out motion-reduce:transition-none'
        )}
        aria-hidden={!menuVisible}
      >
        <button
          ref={open ? undefined : buttonRef}
          type="button"
          onClick={() => {
            setClosing(false)
            setOpen(true)
          }}
          className={classNames(
            menuButtonTone,
            menuVisible ? 'opacity-100' : 'opacity-0',
            'relative inline-flex items-center justify-center rounded-none border-0 bg-transparent p-2 shadow-none ring-0 transition-[color,opacity] duration-300 ease-in-out motion-reduce:transition-none'
          )}
          aria-expanded={false}
          aria-controls={menuId}
          tabIndex={menuVisible ? 0 : -1}
        >
          <span className="sr-only">Open main menu</span>
          <Bars3Icon className="block size-7" aria-hidden="true" />
        </button>
      </div>
      <div
        ref={drawerRef}
        id={menuId}
        inert={!open}
        aria-hidden={!open}
        onTransitionEnd={(event) => {
          if (event.target !== event.currentTarget) return
          if (!open) setClosing(false)
        }}
        className={classNames(
          open ? 'translate-x-0' : '-translate-x-full',
          'fixed top-0 left-0 z-20 flex h-svh transition-transform duration-700 ease-in-out motion-reduce:transition-none'
        )}
      >
        <div className="flex h-full w-44 flex-col justify-between space-y-1 overflow-y-auto bg-linear-to-t from-purple-300 to-purple-50 pt-4 pr-6 pb-3 pl-4 shadow-xl">
          <div>
            <div className="pb-2 font-caveat text-4xl text-purple-950">
              <Link
                href="/"
                onClick={() => {
                  setOpen(false)
                  setClosing(true)
                }}
              >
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
                  onClick={() => {
                    setOpen(false)
                    setClosing(true)
                  }}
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
        <button
          ref={open ? buttonRef : undefined}
          type="button"
          onClick={() => {
            setOpen(false)
            setClosing(true)
          }}
          className={classNames(
            menuButtonTone,
            (open || closing) ? null : 'invisible',
            'mt-4 ml-2 inline-flex h-fit items-center justify-center rounded-none border-0 bg-transparent p-2 shadow-none ring-0 transition duration-300 ease-in-out'
          )}
          aria-expanded={open}
          aria-controls={menuId}
          tabIndex={open ? 0 : -1}
        >
          <span className="sr-only">Close main menu</span>
          <XMarkIcon className="block size-7" aria-hidden="true" />
        </button>
      </div>
    </nav>
  )
}
