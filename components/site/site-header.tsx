'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { chapters, site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-1000 ease-(--ease-museum)',
        scrolled || open
          ? 'border-b border-bone/[0.06] bg-night/75 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="frame flex h-(--nav-h) items-center justify-between gap-6">
        <Link
          href="/"
          className="eyebrow shrink-0 text-bone transition-opacity duration-700 hover:opacity-70"
          onClick={() => setOpen(false)}
        >
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {chapters.map((chapter) => (
              <li key={chapter.id}>
                <Link
                  href={`/#${chapter.id}`}
                  className="eyebrow group/nav relative py-2 text-bone/60 transition-colors duration-700 hover:text-bone"
                >
                  {chapter.label}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-1/2 h-px w-0 -translate-x-1/2 bg-wine-line transition-all duration-700 ease-(--ease-museum) group-hover/nav:w-full"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-6">
          <Link
            href="/#contact"
            className="eyebrow group/cta hidden items-center gap-3 text-bone/80 transition-colors duration-700 hover:text-bone md:inline-flex"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-wine-line transition-colors duration-700 group-hover/cta:bg-bone"
            />
            {"Let's work together"}
          </Link>

          <button
            type="button"
            className="eyebrow relative flex h-10 items-center gap-3 text-bone lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? 'Close' : 'Menu'}</span>
            <span aria-hidden="true" className="relative block h-2.5 w-6">
              <span
                className={cn(
                  'absolute left-0 h-px w-full bg-bone transition-transform duration-700 ease-(--ease-museum)',
                  open ? 'top-1/2 rotate-45' : 'top-0',
                )}
              />
              <span
                className={cn(
                  'absolute left-0 h-px w-full bg-bone transition-transform duration-700 ease-(--ease-museum)',
                  open ? 'top-1/2 -rotate-45' : 'bottom-0',
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100svh-var(--nav-h))] bg-night lg:hidden"
      >
        <nav aria-label="Mobile" className="frame flex h-full flex-col justify-between pb-10 pt-10">
          <ul className="flex flex-col">
            {chapters.map((chapter, i) => (
              <li
                key={chapter.id}
                className="animate-reveal-up border-b border-bone/[0.08]"
                style={{ animationDelay: `${120 + i * 80}ms` }}
              >
                <Link
                  href={`/#${chapter.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-5"
                >
                  <span className="display text-5xl text-bone">{chapter.label}</span>
                  <span className="font-serif text-base italic text-ash">{chapter.numeral}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-4">
            <span className="h-px w-12 bg-wine-line" aria-hidden="true" />
            <p className="font-serif text-xl italic text-silver">{site.statement}</p>
          </div>
        </nav>
      </div>
    </header>
  )
}
