'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { Menu, X, Calendar, Scissors, ChevronDown, MessageCircle } from 'lucide-react'
import { LINKS } from '@/lib/constants'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Home',     href: '/'        },
  { label: 'Services', href: '/services' },
  { label: 'Gallery',  href: '/gallery'  },
  { label: 'Book',     href: '/contact'  },
]

export function Nav() {
  const pathname                   = usePathname()
  const [open,     setOpen]        = useState(false)
  const [scrolled, setScrolled]    = useState(false)
  const [bookOpen, setBookOpen]    = useState(false)
  const dropdownRef                = useRef<HTMLDivElement>(null)
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false); setBookOpen(false) }, [pathname])

  // Lock body scroll when mobile drawer open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setBookOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const transparent = isHome && !scrolled

  return (
    <>
      <header
        role="banner"
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          transparent
            ? 'bg-transparent py-5'
            : 'bg-ivory-50 py-3 shadow-warm-sm border-b border-ivory-300'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            aria-label="Parted — go to homepage"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className={cn(
              'w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-300',
              transparent
                ? 'border-white/50 text-white'
                : 'border-gold/50 text-gold-deep'
            )}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                <path d="M8 12h8M12 8v8" strokeLinecap="round"/>
              </svg>
            </div>
            <span className={cn(
              'font-serif text-lg font-semibold tracking-wide transition-colors duration-300',
              transparent ? 'text-white' : 'text-charcoal'
            )}>
              PARTED
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {NAV_LINKS.map(link => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'text-sm tracking-wide transition-all duration-200 relative pb-0.5',
                    'after:absolute after:bottom-0 after:left-0 after:h-px after:transition-all after:duration-300',
                    active
                      ? transparent
                        ? 'text-gold-light font-medium after:w-full after:bg-gold-light'
                        : 'text-gold-deep font-medium after:w-full after:bg-gold-deep'
                      : transparent
                        ? 'text-white/80 hover:text-white after:w-0 hover:after:w-full after:bg-white'
                        : 'text-stone-mid hover:text-charcoal after:w-0 hover:after:w-full after:bg-gold-deep'
                  )}
                  aria-current={active ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Desktop CTA — dropdown for Ladies / Men */}
          <div className="hidden md:flex items-center gap-2" ref={dropdownRef}>
            {/* Dropdown trigger */}
            <div className="relative">
              <button
                onClick={() => setBookOpen(v => !v)}
                className={cn(
                  'flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300',
                  transparent
                    ? 'bg-white/15 backdrop-blur-sm border border-white/30 text-white hover:bg-white/25'
                    : 'bg-gold hover:bg-gold-deep text-white shadow-warm-sm hover:shadow-gold hover:-translate-y-px'
                )}
                aria-expanded={bookOpen}
                aria-haspopup="menu"
                aria-label="Open booking options"
              >
                <Calendar size={14} />
                Book Now
                <ChevronDown size={13} className={cn('transition-transform duration-200', bookOpen && 'rotate-180')} />
              </button>

              {/* Dropdown panel */}
              {bookOpen && (
                <div
                  className="absolute right-0 top-full mt-2 w-52 bg-ivory-50 rounded-2xl shadow-warm-lg border border-ivory-300 overflow-hidden py-1 z-50"
                  role="menu"
                  aria-label="Booking options"
                >
                  <a
                    href={LINKS.freshaLadies}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-charcoal hover:bg-gold/8 hover:text-gold-deep transition-colors"
                    onClick={() => setBookOpen(false)}
                  >
                    <Calendar size={14} className="text-gold shrink-0" />
                    <div>
                      <p className="font-semibold leading-none">Book Ladies</p>
                      <p className="text-xs text-stone-warm mt-0.5">Hair salon services</p>
                    </div>
                  </a>
                  <div className="h-px bg-ivory-300 mx-3" />
                  <a
                    href={LINKS.freshaMen}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-charcoal hover:bg-gold/8 hover:text-gold-deep transition-colors"
                    onClick={() => setBookOpen(false)}
                  >
                    <Scissors size={14} className="text-gold shrink-0" />
                    <div>
                      <p className="font-semibold leading-none">Book Men</p>
                      <p className="text-xs text-stone-warm mt-0.5">Barbershop services</p>
                    </div>
                  </a>
                  <div className="h-px bg-ivory-300 mx-3" />
                  <a
                    href={LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-charcoal hover:bg-gold/8 hover:text-gold-deep transition-colors rounded-b-2xl"
                    onClick={() => setBookOpen(false)}
                  >
                    <MessageCircle size={14} className="text-gold shrink-0" />
                    <div>
                      <p className="font-semibold leading-none">Chat on WhatsApp</p>
                      <p className="text-xs text-stone-warm mt-0.5">Quick questions & enquiries</p>
                    </div>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(v => !v)}
            className={cn(
              'md:hidden p-2 rounded-lg transition-colors',
              transparent ? 'text-white hover:bg-white/10' : 'text-charcoal hover:bg-ivory-200'
            )}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          'fixed inset-0 z-40 md:hidden transition-all duration-400',
          open ? 'pointer-events-auto' : 'pointer-events-none'
        )}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div
          className={cn(
            'absolute inset-0 bg-charcoal/50 backdrop-blur-sm transition-opacity duration-400',
            open ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setOpen(false)}
        />

        {/* Panel */}
        <div
          className={cn(
            'absolute top-0 right-0 h-full w-[280px] bg-ivory-50 shadow-warm-lg flex flex-col transition-transform duration-400',
            open ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-ivory-300">
            <span className="font-serif text-charcoal text-base font-semibold tracking-wide">PARTED</span>
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg text-stone-mid hover:text-charcoal hover:bg-ivory-200 transition-colors"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col px-4 pt-4 gap-1 flex-1" aria-label="Mobile navigation">
            {NAV_LINKS.map(link => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-4 py-3.5 rounded-xl text-base transition-colors duration-200',
                    active
                      ? 'bg-gold/10 text-gold-deep font-semibold'
                      : 'text-charcoal hover:bg-ivory-200'
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Mobile CTAs — Ladies / Men / WhatsApp */}
          <div className="px-5 pb-8 pt-4 border-t border-ivory-300 flex flex-col gap-2.5">
            <p className="text-[10px] text-stone-warm uppercase tracking-widest font-semibold mb-1 px-1">Book an appointment</p>
            <a
              href={LINKS.freshaLadies}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-deep text-white py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300"
            >
              <Calendar size={15} /> Book Ladies
            </a>
            <a
              href={LINKS.freshaMen}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-charcoal hover:bg-charcoal-soft text-ivory-100 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300"
            >
              <Scissors size={15} /> Book Men
            </a>
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 border border-ivory-400 text-charcoal hover:border-gold hover:text-gold-deep py-3.5 rounded-full text-sm font-medium transition-all duration-300"
            >
              <MessageCircle size={15} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
