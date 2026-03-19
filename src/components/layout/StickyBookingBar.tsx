'use client'
import { Calendar, Scissors, MessageCircle } from 'lucide-react'
import { LINKS } from '@/lib/constants'

export function StickyBookingBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30 md:hidden border-t border-ivory-300 bg-ivory-50/95 backdrop-blur-md px-4 py-3 flex gap-2.5 shadow-warm-lg"
      role="complementary"
      aria-label="Quick booking bar"
    >
      <div className="flex-1 grid grid-cols-2 gap-2">
        <a
          href={LINKS.freshaLadies}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 bg-gold hover:bg-gold-deep text-white py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 shadow-warm-sm"
          aria-label="Book Ladies via Fresha"
        >
          <Calendar size={14} />
          Ladies
        </a>
        <a
          href={LINKS.freshaMen}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 bg-charcoal hover:bg-charcoal-soft text-ivory-100 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 shadow-warm-sm"
          aria-label="Book Men via Fresha"
        >
          <Scissors size={14} />
          Men
        </a>
      </div>
      <a
        href={LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center border border-ivory-400 hover:border-gold text-charcoal hover:text-gold-deep px-4 py-3 rounded-full transition-all duration-300 w-12 sm:w-auto"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={18} className="sm:hidden" />
        <span className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium"><MessageCircle size={15} /> WhatsApp</span>
      </a>
    </div>
  )
}
