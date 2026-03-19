'use client'
import { useState, useCallback, useEffect } from 'react'
import { Star } from 'lucide-react'
import { TESTIMONIALS } from '@/lib/constants'

export default function TestimonialsCarousel() {
  const [idx,       setIdx]       = useState(0)
  const [dragging,  setDragging]  = useState(false)
  const [startX,    setStartX]    = useState(0)

  const prev = useCallback(() => setIdx(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length), [])
  const next = useCallback(() => setIdx(i => (i + 1) % TESTIMONIALS.length), [])

  // Auto-advance every 6 s
  useEffect(() => {
    const t = setInterval(next, 6000)
    return () => clearInterval(t)
  }, [next])

  const t = TESTIMONIALS[idx]

  return (
    <div className="relative max-w-3xl mx-auto select-none" aria-label="Client testimonials">
      {/* Card */}
      <div
        className="bg-ivory-50 border border-ivory-300 rounded-2xl px-8 sm:px-12 py-10 shadow-warm-md text-center"
        onMouseDown={e => { setDragging(true); setStartX(e.clientX) }}
        onMouseUp={e => {
          if (!dragging) return
          const delta = e.clientX - startX
          if (delta < -50) next()
          else if (delta > 50) prev()
          setDragging(false)
        }}
        onMouseLeave={() => setDragging(false)}
      >
        {/* Stars */}
        <div className="flex justify-center gap-1 mb-5" aria-label="5 star rating">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star key={i} size={14} className="text-gold fill-gold" />
          ))}
        </div>

        {/* Quote */}
        <blockquote>
          <p className="font-serif text-lg sm:text-xl text-charcoal leading-relaxed italic mb-6">
            &ldquo;{t.text}&rdquo;
          </p>
        </blockquote>

        {/* Author */}
        <div className="flex items-center justify-center gap-3">
          {/* Avatar circle */}
          <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center">
            <span className="font-serif text-gold-deep text-sm font-semibold">{t.initials}</span>
          </div>
          <div className="text-left">
            <p className="text-charcoal font-semibold text-sm">{t.name}</p>
            <p className="text-stone-warm text-xs">{t.service}</p>
          </div>
        </div>
      </div>

      {/* Navigation dots */}
      <div className="flex justify-center gap-2 mt-6" role="tablist" aria-label="Testimonial pages">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === idx}
            aria-label={`Go to testimonial ${i + 1}`}
            onClick={() => setIdx(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === idx ? 'w-6 bg-gold' : 'w-1.5 bg-ivory-400 hover:bg-stone-warm'
            }`}
          />
        ))}
      </div>

      {/* Prev/Next buttons (desktop) */}
      <button
        onClick={prev}
        className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-10 h-10 rounded-full bg-ivory-50 border border-ivory-300 shadow-warm-sm items-center justify-center text-stone-warm hover:text-charcoal hover:border-gold/40 transition-all duration-200"
        aria-label="Previous testimonial"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-10 h-10 rounded-full bg-ivory-50 border border-ivory-300 shadow-warm-sm items-center justify-center text-stone-warm hover:text-charcoal hover:border-gold/40 transition-all duration-200"
        aria-label="Next testimonial"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  )
}
