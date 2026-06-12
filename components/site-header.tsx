'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/services', label: 'Services' },
  { href: '/training', label: 'Training' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="flex shrink-0 flex-col leading-none">
          <span className="font-serif text-lg font-semibold tracking-tight text-foreground md:text-xl">
            Danny&apos;s Zara
          </span>
          <span className="text-[0.6rem] font-medium uppercase tracking-[0.35em] text-primary">
            Cake Clinic
          </span>
        </Link>

        {/*
          Desktop navigation links (lg breakpoint and up, ≥1024px).
          Uses `flex max-lg:hidden` instead of `hidden lg:flex` so the nav is
          flex by default and only hidden on smaller screens. The old pattern
          applied `display: none` via `hidden` at every width; `lg:flex` must
          override it inside a media query, which can fail to win in the cascade.
        */}
        <ul className="flex max-lg:hidden shrink-0 items-center gap-7">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right-side actions: Order CTA on desktop, hamburger toggle on mobile */}
        <div className="flex shrink-0 items-center">
          <Link
            href="/order"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 lg:inline-flex"
          >
            Order a Cake
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-md p-2 text-foreground lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu — only rendered visually below lg */}
      <div
        className={cn(
          'overflow-hidden border-t border-border/60 bg-background transition-[max-height] duration-300 lg:hidden',
          open ? 'max-h-96' : 'max-h-0',
        )}
      >
        <ul className="flex flex-col gap-1 px-5 py-4">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              href="/order"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-primary px-5 py-2.5 text-center text-sm font-medium text-primary-foreground"
            >
              Order a Cake
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}
