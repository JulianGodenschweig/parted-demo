'use client'
import { useState, useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { LINKS } from '@/lib/constants'

export function FloatingWhatsApp() {
  const [show,    setShow]    = useState(false)
  const [tooltip, setTooltip] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => { setShow(true); setTooltip(true) }, 2500)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!tooltip) return
    const t = setTimeout(() => setTooltip(false), 5000)
    return () => clearTimeout(t)
  }, [tooltip])

  if (!show) return null

  return (
    <div className="fixed bottom-24 sm:bottom-8 right-5 z-40">
      {/* Tooltip */}
      {tooltip && (
        <div className="absolute bottom-full right-0 mb-3 bg-white rounded-xl shadow-warm-md border border-ivory-300 px-4 py-3 w-52 animate-fade-in">
          <button
            onClick={() => setTooltip(false)}
            className="absolute top-2 right-2 text-stone-warm hover:text-charcoal"
            aria-label="Close tooltip"
          >
            <X size={12} />
          </button>
          <p className="text-charcoal text-xs font-semibold mb-0.5">Chat with us 👋</p>
          <p className="text-stone-warm text-xs leading-snug">Quick question? We reply fast on WhatsApp.</p>
        </div>
      )}

      {/* Button */}
      <a
        href={LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-warm-lg hover:bg-[#1da851] transition-all duration-300 hover:scale-110"
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
        <MessageCircle size={24} fill="white" stroke="none" />
      </a>
    </div>
  )
}
