import Image from 'next/image'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import { LINKS, SERVICES, IMAGES } from '@/lib/constants'
import { Calendar, MessageCircle, Clock, CheckCircle2, Star, Scissors } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services | Parted Hair Salon Windhoek',
  description: 'Explore our full range of hair services — balayage, colour, cuts, treatments, bridal upstyles, and more. Book via Fresha or chat on WhatsApp.',
}

export default function ServicesPage() {
  return (
    <>
      {/* ── Page Hero ─────────────────────────────────────────────────────── */}
      <section className="section-charcoal pt-28 pb-16 sm:pt-36 sm:pb-20 text-center relative overflow-hidden">
        {/* Lighter overlay base */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 to-charcoal/95 z-0" />
        <div className="absolute inset-0 bg-[#3a1f00]/5 z-0" />
        {/* Subtle noise */}
        <div className="absolute inset-0 texture-overlay opacity-50 z-0" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-8">
          <AnimateOnScroll>
            <p className="text-gold/90 text-[10px] font-semibold tracking-[0.28em] uppercase mb-4 drop-shadow-sm">What we offer</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory-50 font-semibold leading-tight mb-5 drop-shadow-sm">
              What we do best
            </h1>
            <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-lg mx-auto mb-8 font-medium">
              Every service, tailored to you. Explore our full menu below — and if you&apos;re not sure where to start, just ask.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={LINKS.freshaLadies}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gold hover:bg-gold-deep text-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-gold"
              >
                <Calendar size={15} /> Book Ladies
              </a>
              <a
                href={LINKS.freshaMen}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-ivory-50/15 hover:bg-ivory-50/25 border border-ivory-50/40 text-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300"
              >
                <Scissors size={15} /> Book Men
              </a>
              <a
                href={LINKS.whatsappInquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-transparent hover:bg-white/10 text-white/90 hover:text-white px-6 py-3.5 rounded-full text-sm font-medium transition-all duration-300"
              >
                <MessageCircle size={15} /> Ask us anything
              </a>
            </div>
          </AnimateOnScroll>
        </div>
        <div className="h-px absolute bottom-0 left-0 right-0 bg-gradient-to-r from-transparent via-gold/30 to-transparent z-10" />
      </section>

      {/* ── Service Categories ─────────────────────────────────────────────── */}
      {SERVICES.map((cat, catIdx) => {
        const isEven = catIdx % 2 === 0
        return (
          <section
            key={cat.category}
            id={cat.category.toLowerCase().replace(/[^a-z]/g, '-')}
            className={isEven ? 'section-ivory py-16 sm:py-20' : 'section-sand py-16 sm:py-20'}
            aria-labelledby={`cat-${catIdx}`}
          >
            <div className="container-wide">
              {/* Category header */}
              <AnimateOnScroll>
                <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start mb-10">
                  {/* Image */}
                  <div className="lg:col-span-2 relative">
                    <div className="rounded-2xl overflow-hidden shadow-warm-md aspect-[16/9] lg:aspect-[4/3] relative">
                      <Image
                        src={cat.image}
                        alt={`${cat.category} services at Parted salon`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent" />
                      {/* Category badge */}
                      <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-ivory-50/90 backdrop-blur-sm rounded-full px-3 py-1.5 border border-ivory-300/50">
                        <span className="text-lg">{cat.icon}</span>
                        <span className="font-serif text-charcoal text-sm font-semibold">{cat.category}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="lg:col-span-3 flex flex-col justify-center">
                    <span className="text-2xl mb-3 block">{cat.icon}</span>
                    <h2 id={`cat-${catIdx}`} className="font-serif text-2xl sm:text-3xl text-charcoal font-semibold mb-3">{cat.category}</h2>
                    <p className="text-stone-warm text-base leading-relaxed mb-6">{cat.description}</p>

                    {/* Service cards */}
                    <div className="space-y-4">
                      {cat.services.map(svc => (
                        <div
                          key={svc.name}
                          className={`rounded-xl p-5 border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-all duration-200 ${
                            svc.highlight
                              ? 'bg-ivory-50 border-gold/30 shadow-warm-sm ring-1 ring-gold/10'
                              : 'bg-ivory-50 border-ivory-300 hover:border-ivory-400 hover:shadow-warm-sm'
                          }`}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-charcoal text-sm">{svc.name}</h3>
                              {svc.highlight && (
                                <span className="flex items-center gap-1 text-[10px] font-semibold text-gold-deep bg-gold/10 px-2 py-0.5 rounded-full border border-gold/20 tracking-wide">
                                  <Star size={9} className="fill-gold text-gold" /> Signature
                                </span>
                              )}
                            </div>
                            <p className="text-stone-warm text-xs leading-relaxed">{svc.description}</p>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="flex items-center gap-1.5 text-xs text-stone-mid border border-ivory-300 px-3 py-1.5 rounded-full">
                              <Clock size={11} className="text-gold" /> {svc.duration}
                            </span>
                            <a
                              href={LINKS.freshaBook}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold text-gold-deep hover:text-gold bg-gold/8 hover:bg-gold/15 px-3 py-1.5 rounded-full border border-gold/20 transition-all duration-200"
                            >
                              Book
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          </section>
        )
      })}

      {/* ── Booking CTA strip ─────────────────────────────────────────────── */}
      <section className="section-charcoal py-12 sm:py-16 texture-overlay relative">
        <div className="relative z-10 container-narrow text-center">
          <AnimateOnScroll>
            <h2 className="font-serif text-2xl sm:text-3xl text-ivory-100 font-semibold mb-3">
              Ready to book your next look?
            </h2>
            <p className="text-ivory-300/55 text-sm mb-7">
              Choose your service online or send us a WhatsApp — we&apos;re happy to help you find the right treatment.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={LINKS.freshaLadies}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gold hover:bg-gold-deep text-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-gold"
              >
                <Calendar size={15} /> Book Ladies
              </a>
              <a
                href={LINKS.freshaMen}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-ivory-50/15 hover:bg-ivory-50/25 border border-ivory-50/40 text-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300"
              >
                <Scissors size={15} /> Book Men
              </a>
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-transparent hover:bg-white/10 text-white/90 hover:text-white px-6 py-3.5 rounded-full text-sm font-medium transition-all duration-300"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
