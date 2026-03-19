import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Calendar, Scissors } from 'lucide-react'
import { BRAND, LINKS, HOURS } from '@/lib/constants'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="bg-charcoal text-ivory-200 relative overflow-hidden"
      aria-label="Site footer"
    >
      {/* Warm top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      {/* Very subtle grain overlay on dark bg */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">
              <div className="w-7 h-7 rounded-full border border-gold/40 flex items-center justify-center text-gold">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                  <path d="M8 12h8M12 8v8" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="font-serif text-cream-100 text-base font-semibold tracking-wide">PARTED</span>
            </Link>
            <p className="text-ivory-300/60 text-sm leading-relaxed mb-6 max-w-xs">
              Windhoek's home of expert colour, precision cuts, and restorative hair care. Book your next appointment today.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3">
              <a
                href={LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Parted on Facebook"
                className="w-9 h-9 rounded-full border border-ivory-300/15 hover:border-gold/50 flex items-center justify-center text-ivory-300/50 hover:text-gold transition-all duration-300"
              >
                <Facebook size={15} />
              </a>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Parted on Instagram"
                className="w-9 h-9 rounded-full border border-ivory-300/15 hover:border-gold/50 flex items-center justify-center text-ivory-300/50 hover:text-gold transition-all duration-300"
              >
                <Instagram size={15} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs tracking-[0.22em] uppercase font-semibold text-gold mb-5">Explore</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Home',           href: '/'         },
                { label: 'Services',        href: '/services'  },
                { label: 'Gallery',         href: '/gallery'   },
                { label: 'Contact & Book',  href: '/contact'   },
                { label: 'Book Ladies',     href: LINKS.freshaLadies, external: true },
                { label: 'Book Men',        href: LINKS.freshaMen,    external: true },
              ].map(l => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    target={l.external ? '_blank' : undefined}
                    rel={l.external ? 'noopener noreferrer' : undefined}
                    className="text-sm text-ivory-300/60 hover:text-gold transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-xs tracking-[0.22em] uppercase font-semibold text-gold mb-5 flex items-center gap-2">
              <Clock size={12} /> Hours
            </h3>
            <ul className="space-y-1.5">
              {HOURS.map(h => (
                <li key={h.day} className="flex justify-between gap-4 text-xs">
                  <span className="text-ivory-300/50">{h.day.slice(0,3)}</span>
                  <span className={h.open ? 'text-ivory-300/80' : 'text-blush-deep/80'}>{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs tracking-[0.22em] uppercase font-semibold text-gold mb-5">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${BRAND.phone}`}
                  className="flex items-start gap-3 text-sm text-ivory-300/60 hover:text-gold transition-colors"
                >
                  <Phone size={14} className="text-gold mt-0.5 shrink-0" />
                  {BRAND.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-start gap-3 text-sm text-ivory-300/60 hover:text-gold transition-colors break-all"
                >
                  <Mail size={14} className="text-gold mt-0.5 shrink-0" />
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={LINKS.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-ivory-300/60 hover:text-gold transition-colors"
                >
                  <MapPin size={14} className="text-gold mt-0.5 shrink-0" />
                  {BRAND.address}
                </a>
              </li>
            </ul>

            {/* Book CTAs */}
            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={LINKS.freshaLadies}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-deep text-white px-4 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300"
              >
                <Calendar size={12} /> Book Ladies
              </a>
              <a
                href={LINKS.freshaMen}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-ivory-300/20 text-ivory-300 hover:text-gold hover:border-gold/50 px-4 py-2.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300"
              >
                <Scissors size={12} /> Book Men
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-ivory-300/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory-300/30">
          <p>© {year} Parted Hair Salon. Sipres Street 10, Suiderhof, Windhoek.</p>
          <p className="flex items-center gap-1.5">
            Built with care ·
            <a href={LINKS.freshaBook} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
              Book via Fresha
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
