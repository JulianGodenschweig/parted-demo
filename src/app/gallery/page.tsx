'use client'

import Image from 'next/image'
import { useState, useEffect, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { LINKS, IMAGES } from '@/lib/constants'

const CATEGORIES = ['All', 'Colour', 'Cuts', 'Styling', 'Special Occasions']

const REELS = [
  { title: 'Balayage transformation',   label: 'Colour', poster: IMAGES.gallery[2].src },
  { title: 'Bridal upstyle tutorial',   label: 'Bridal', poster: IMAGES.gallery[7].src },
  { title: 'Behind the chair moments',  label: 'Styling', poster: IMAGES.gallery[1].src },
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIdx,    setLightboxIdx]    = useState<number | null>(null)

  const filtered = activeCategory === 'All'
    ? IMAGES.gallery
    : IMAGES.gallery.filter(img => img.category === activeCategory)

  // Keyboard navigation for lightbox
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (lightboxIdx === null) return
    if (e.key === 'Escape')     setLightboxIdx(null)
    if (e.key === 'ArrowRight') setLightboxIdx(i => i === null ? null : (i + 1) % filtered.length)
    if (e.key === 'ArrowLeft')  setLightboxIdx(i => i === null ? null : (i - 1 + filtered.length) % filtered.length)
  }, [lightboxIdx, filtered.length])

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = lightboxIdx !== null ? 'hidden' : ''
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [handleKey, lightboxIdx])

  return (
    <>
      {/* ── Page Hero ─────────────────────────────────────────────────────── */}
      <section className="section-charcoal pt-28 pb-16 sm:pt-36 sm:pb-20 text-center relative overflow-hidden">
        {/* Deep gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 to-charcoal/95 z-0" />
        <div className="absolute inset-0 bg-[#3a1f00]/5 z-0" />
        {/* Subtle noise */}
        <div className="absolute inset-0 texture-overlay opacity-50 z-0" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-8">
          <AnimateOnScroll>
            <p className="text-gold/80 text-[10px] font-semibold tracking-[0.28em] uppercase mb-4">Gallery</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory-100 font-semibold leading-tight mb-5">
              The Parted lookbook
            </h1>
            <p className="text-ivory-300/60 text-base sm:text-lg leading-relaxed max-w-lg mx-auto">
              A curated selection of our work — from lived-in colour to styled-for-the-occasion perfection. Each look crafted with care.
            </p>
          </AnimateOnScroll>
        </div>
        <div className="h-px absolute bottom-0 left-0 right-0 bg-gradient-to-r from-transparent via-gold/30 to-transparent z-10" />
      </section>

      {/* ── Gallery grid ──────────────────────────────────────────────────── */}
      <section className="section-ivory py-16 sm:py-20" aria-labelledby="gallery-grid-heading">
        <div className="container-wide">
          {/* Filter tabs */}
          <AnimateOnScroll>
            <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist" aria-label="Filter gallery by category">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={cat === activeCategory}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-250 border ${
                    cat === activeCategory
                      ? 'bg-charcoal text-ivory-100 border-charcoal shadow-warm-sm'
                      : 'bg-ivory-50 text-stone-mid border-ivory-300 hover:border-ivory-400 hover:text-charcoal'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimateOnScroll>

          {/* Masonry grid */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
            {filtered.map((img, i) => (
              <AnimateOnScroll key={`${img.caption}-${i}`} delay={i * 40} className="break-inside-avoid">
                <button
                  onClick={() => setLightboxIdx(i)}
                  className="group relative w-full overflow-hidden rounded-xl shadow-warm-sm hover:shadow-warm-md transition-all duration-300 block"
                  aria-label={`View ${img.caption} in lightbox`}
                >
                  <div className={`relative ${IMAGES.galleryMeta[i % IMAGES.galleryMeta.length]?.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'} overflow-hidden`}>
                    <Image
                      src={img.src}
                      alt={img.caption}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition-transform duration-600 group-hover:scale-105"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/35 transition-colors duration-300" />
                    {/* Caption */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-white text-xs font-medium tracking-wide">{img.caption}</p>
                      <span className="inline-block mt-1 text-[10px] text-white/70 bg-white/15 px-2 py-0.5 rounded-full">{img.category}</span>
                    </div>
                  </div>
                </button>
              </AnimateOnScroll>
            ))}
          </div>

          {/* Facebook photos CTA */}
          <AnimateOnScroll className="mt-12 text-center">
            <p className="text-stone-warm text-sm mb-4">See our full portfolio on Facebook</p>
            <a
              href={LINKS.facebookPhotos}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-ivory-400 hover:border-gold text-charcoal hover:text-gold-deep px-7 py-3 rounded-full text-sm font-semibold transition-all duration-300"
            >
              <ExternalLink size={14} /> View all on Facebook
            </a>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Video Reels Section ───────────────────────────────────────────── */}
      <section className="section-sand py-16 sm:py-20" aria-labelledby="reels-heading">
        <div className="container-wide">
          <AnimateOnScroll>
            <SectionHeader
              eyebrow="Behind the Chair"
              title="Watch our reels"
              subtitle="Short clips of our work, transformations, and salon life. Follow us on Facebook for more."
            />
          </AnimateOnScroll>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {REELS.map((reel, i) => (
              <AnimateOnScroll key={reel.title} delay={i * 80}>
                <a
                  href={LINKS.facebookReels}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block rounded-2xl overflow-hidden aspect-[9/16] sm:aspect-[3/4] shadow-warm-md hover:shadow-warm-lg transition-all duration-300"
                  aria-label={`Watch reel: ${reel.title} on Facebook`}
                >
                  {/* Poster image */}
                  <Image
                    src={reel.poster}
                    alt={`Reel preview: ${reel.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-600 group-hover:scale-105"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />

                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300">
                      <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6 ml-1">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>

                  {/* Label */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-[10px] text-white/60 uppercase tracking-widest font-medium">{reel.label}</span>
                    <p className="text-white font-serif text-sm font-semibold mt-0.5 leading-snug">{reel.title}</p>
                    <p className="text-white/50 text-xs mt-1.5 flex items-center gap-1">
                      <ExternalLink size={10} /> Watch on Facebook
                    </p>
                  </div>
                </a>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="mt-10 text-center">
            <a
              href={LINKS.facebookReels}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-charcoal hover:bg-charcoal-soft text-ivory-100 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-warm-md"
            >
              <ExternalLink size={14} /> View all reels on Facebook
            </a>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Lightbox ──────────────────────────────────────────────────────── */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={() => setLightboxIdx(null)}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh]" onClick={e => e.stopPropagation()}>
            {/* Close */}
            <button
              onClick={() => setLightboxIdx(null)}
              className="absolute -top-12 right-0 text-white/60 hover:text-white transition-colors p-2"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>

            {/* Image */}
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-warm-lg">
              <Image
                src={filtered[lightboxIdx].src}
                alt={filtered[lightboxIdx].caption}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            {/* Caption */}
            <div className="mt-4 flex items-center justify-between">
              <p className="text-white/80 text-sm font-medium">{filtered[lightboxIdx].caption}</p>
              <span className="text-white/40 text-xs">{lightboxIdx + 1} / {filtered.length}</span>
            </div>

            {/* Prev/Next */}
            <button
              onClick={() => setLightboxIdx(i => i === null ? null : (i - 1 + filtered.length) % filtered.length)}
              className="absolute left-2 top-1/2 -translate-y-1/2 -translate-x-10 bg-ivory-50/10 hover:bg-ivory-50/20 text-white rounded-full p-2.5 transition-all duration-200 border border-white/10"
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => setLightboxIdx(i => i === null ? null : (i + 1) % filtered.length)}
              className="absolute right-2 top-1/2 -translate-y-1/2 translate-x-10 bg-ivory-50/10 hover:bg-ivory-50/20 text-white rounded-full p-2.5 transition-all duration-200 border border-white/10"
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
