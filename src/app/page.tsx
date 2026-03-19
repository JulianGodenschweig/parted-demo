import Image from 'next/image'
import Link from 'next/link'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import TestimonialsCarousel from '@/components/home/TestimonialsCarousel'
import FaqAccordion from '@/components/home/FaqAccordion'
import { BRAND, LINKS, HOURS, FAQS, IMAGES } from '@/lib/constants'
import { Star, MapPin, Clock, Phone, ArrowRight, Sparkles, Heart, Award, Calendar, MessageCircle, Users, Scissors } from 'lucide-react'

export const metadata = {
  title: 'Parted | Premium Hair Salon in Windhoek, Namibia',
  description:
    "Windhoek's most trusted hair salon. Expert balayage, colour, cutting, styling, and treatments. Book your appointment online via Fresha or chat with us on WhatsApp.",
  keywords: ['hair salon windhoek', 'balayage windhoek', 'hair colour namibia', 'Parted salon', 'bridal hair windhoek', 'suiderhof salon'],
  openGraph: {
    title: 'Parted | Premium Hair Salon in Windhoek',
    description: "Hair that feels like you, only better. Windhoek's home of expert colour, styling, and care.",
    type: 'website',
    locale: 'en_NA',
  },
}

export default function HomePage() {
  return (
    <>
      {/* ── 1. HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden texture-overlay"
        aria-label="Hero"
      >
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.hero1}
            alt="Parted salon interior — warm, modern, elegant"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {/* Lighter, atmospheric overlay — keeps image rich without muddiness */}
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-charcoal/60" />
          {/* Subtle warm amber tint */}
          <div className="absolute inset-0 bg-[#3a1f00]/5" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6 pt-32 pb-20">
          <p
            className="inline-block text-gold/90 text-[10px] font-semibold tracking-[0.35em] uppercase mb-6 animate-fade-in"
            style={{ animationDelay: '0.2s', animationFillMode: 'both' }}
          >
            ✦ Windhoek&apos;s Premier Hair Studio ✦
          </p>

          <h1
            className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-semibold leading-[1.05] mb-8 animate-slide-up drop-shadow-sm"
            style={{ animationDelay: '0.35s', animationFillMode: 'both' }}
          >
            Hair that feels like
            <span className="block italic text-ivory-100 mt-2 font-normal">you, only better.</span>
          </h1>

          <p
            className="text-white/90 text-sm sm:text-base max-w-lg mx-auto mb-12 leading-relaxed animate-slide-up drop-shadow-sm font-medium tracking-wide"
            style={{ animationDelay: '0.55s', animationFillMode: 'both' }}
          >
            Expert colour, precision cuts, and restorative treatments — crafted for every client who deserves to feel consistently extraordinary.
          </p>

          {/* Three-button CTA: Ladies | Men | WhatsApp */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up"
            style={{ animationDelay: '0.72s', animationFillMode: 'both' }}
          >
            <a
              href={LINKS.freshaLadies}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold hover:bg-gold-deep text-white px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-gold hover:-translate-y-0.5 flex items-center justify-center gap-2"
              aria-label="Book a ladies appointment via Fresha"
            >
              <Calendar size={15} /> Book Ladies
            </a>
            <a
              href={LINKS.freshaMen}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-ivory-50/15 backdrop-blur-sm hover:bg-ivory-50/25 border border-ivory-50/40 text-white px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
              aria-label="Book a men's barbershop appointment via Fresha"
            >
              <Scissors size={15} /> Book Men
            </a>
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent hover:bg-white/10 text-white/90 hover:text-white px-6 py-3.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-2"
            >
              <MessageCircle size={15} /> Chat on WhatsApp
            </a>
          </div>

          {/* Trust signals */}
          <div className="mt-20 flex flex-wrap justify-center gap-8 sm:gap-12 text-white/80 text-[11px] sm:text-xs font-medium tracking-wide uppercase">
            {[
              { icon: <Star size={12} className="text-gold fill-gold drop-shadow-sm" />, text: '5★ on Google' },
              { icon: <Award size={12} className="text-gold drop-shadow-sm" />, text: 'Est. Windhoek' },
              { icon: <Heart size={12} className="text-gold drop-shadow-sm" />, text: '200+ happy clients' },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-2.5">
                {item.icon}
                <span className="drop-shadow-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/35 text-[10px] tracking-widest uppercase">
          <span>Discover</span>
          <div className="w-px h-10 bg-white/15 relative overflow-hidden">
            <div className="absolute top-0 w-full bg-white/50 h-4" style={{ animation: 'scrollDown 1.8s ease-in-out infinite' }} />
          </div>
        </div>
      </section>

      {/* ── 2. TRUST BAR ────────────────────────────────────────────────────── */}
      <section className="section-charcoal py-8 sm:py-10 relative" aria-label="Trust signals">
        <div className="h-px absolute top-0 left-0 right-0 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 text-center">
            {[
              { number: '5★',     label: 'Rated on Google' },
              { number: '200+',   label: 'Happy clients' },
              { number: 'Expert', label: 'Colour artists' },
              { number: 'Fresha', label: 'Online booking' },
            ].map((stat, i) => (
              <div key={i} className="border-r border-ivory-300/8 last:border-r-0">
                <p className="font-serif text-2xl sm:text-3xl text-gold font-medium">{stat.number}</p>
                <p className="text-ivory-300/45 text-xs sm:text-sm mt-1 tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="h-px absolute bottom-0 left-0 right-0 bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </section>

      {/* ── 3. INTRO ────────────────────────────────────────────────────────── */}
      <section className="section-ivory py-20 sm:py-28" aria-labelledby="intro-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 text-center">
          <AnimateOnScroll>
            <p className="eyebrow mb-4">Welcome to Parted</p>
            <h2 id="intro-heading" className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal font-semibold leading-tight mb-6">
              Where style, care, and
              <em className="text-stone-mid not-italic"> confidence</em> meet
            </h2>
            <div className="divider-gold" />
            <p className="text-stone-warm text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mt-5">
              Parted is Windhoek&apos;s home of expert hair artistry. Nestled in Suiderhof, our salon offers a calm, beautifully considered space where every client leaves looking — and feeling — like the best version of themselves.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── 4. SERVICES PREVIEW ─────────────────────────────────────────────── */}
      <section className="section-sand py-20 sm:py-28" aria-labelledby="services-heading" id="services">
        <div className="container-wide">
          <AnimateOnScroll>
            <SectionHeader
              eyebrow="Our Specialties"
              title="Signature services"
              subtitle="From lived-in balayage to bridal upstyles — we do it all, beautifully."
            />
          </AnimateOnScroll>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { image: IMAGES.svcColor, title: 'Balayage & Colour', desc: 'Hand-painted colour crafted to complement your features and grow out gracefully.', tag: 'Most popular' },
              { image: IMAGES.svcCut, title: 'Cuts & Styling',    desc: 'Precision cuts and polished blowouts tailored to your face shape and personal style.', tag: null },
              { image: IMAGES.hero1, title: 'Upstyles & Bridal', desc: 'Romantic, elegant updos for the most important moments — proms to wedding days.', tag: null },
              { image: IMAGES.svcTreatment, title: 'Treatments',        desc: 'MK keratin, Botox, and restorative treatments that transform hair from the inside out.', tag: null },
              { image: IMAGES.svcSpecial, title: 'Parted Beauty',     desc: 'Beauty add-ons including brow shaping and curated extras to complete your look.', tag: null },
              { image: IMAGES.stylist, title: 'Kids Menu',         desc: 'Gentle, patient haircuts in a calm environment — perfect for all ages.', tag: null },
            ].map((svc, i) => (
              <AnimateOnScroll key={svc.title} delay={i * 70}>
                <div className="group relative bg-ivory-50 rounded-2xl p-6 sm:p-7 shadow-warm-sm hover:shadow-warm-md transition-all duration-300 hover:-translate-y-1 border border-ivory-300 h-full flex flex-col overflow-hidden">
                  {/* Decorative background accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-full pointer-events-none transition-transform duration-500 group-hover:scale-110" />
                  
                  {svc.tag && (
                    <span className="absolute top-4 right-4 z-10 bg-ivory-50 text-gold-deep text-[10px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full border border-gold/20 shadow-sm">
                      {svc.tag}
                    </span>
                  )}
                  {/* Image Thumbnail */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden mb-5 relative shadow-warm-sm border border-ivory-300 pointer-events-none">
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      sizes="80px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="relative z-10 font-serif text-xl text-charcoal font-semibold mb-2">{svc.title}</h3>
                  <p className="relative z-10 text-stone-warm text-sm leading-relaxed flex-1">{svc.desc}</p>
                  <Link
                    href="/services"
                    className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-gold-deep text-sm font-medium group-hover:gap-3 transition-all duration-300"
                    aria-label={`Learn more about ${svc.title}`}
                  >
                    Learn more <ArrowRight size={13} />
                  </Link>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-charcoal hover:bg-charcoal-soft text-ivory-100 px-8 py-4 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-warm-md hover:-translate-y-px"
            >
              View all services <ArrowRight size={15} />
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── 5. WHY PARTED ───────────────────────────────────────────────────── */}
      <section className="section-ivory py-20 sm:py-28" aria-labelledby="why-heading">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image with depth frame */}
            <AnimateOnScroll direction="left">
              <div className="relative">
                {/* Background frame for depth */}
                <div className="absolute -bottom-4 -right-4 w-full h-full bg-ivory-300 rounded-2xl" />
                <div className="relative rounded-2xl overflow-hidden shadow-warm-lg aspect-[4/5]">
                  <Image
                    src={IMAGES.about}
                    alt="Parted stylist at work"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/25 via-transparent" />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-6 -right-2 sm:-right-6 bg-ivory-50 rounded-2xl shadow-warm-md p-4 border border-ivory-300">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center border border-gold/25">
                      <Star className="w-4 h-4 text-gold fill-gold" />
                    </div>
                    <div>
                      <p className="font-serif text-charcoal font-semibold text-sm leading-none">5.0 Rating</p>
                      <p className="text-stone-warm text-[11px] mt-0.5">Google Reviews</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Text */}
            <div>
              <AnimateOnScroll direction="right">
                <p className="eyebrow mb-4">Why clients choose us</p>
                <h2 id="why-heading" className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal font-semibold leading-tight mb-5">
                  Artistry in every
                  <em className="block text-stone-mid not-italic">single appointment</em>
                </h2>
                <div className="divider-gold" style={{ marginLeft: 0 }} />
                <p className="text-stone-warm leading-relaxed my-6 text-base sm:text-lg">
                  We don&apos;t do cookie-cutter hair. Every client receives a thorough consultation, honest advice, and a result that genuinely suits them — today, and as it grows.
                </p>
              </AnimateOnScroll>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: <Sparkles size={16} className="text-gold" />, title: 'Expert artistry',       desc: 'Trained in the latest techniques, staying current with global trends.' },
                  { icon: <Heart    size={16} className="text-gold" />, title: 'Client-first approach', desc: 'We listen before we cut. Every decision is made with your lifestyle in mind.' },
                  { icon: <Award    size={16} className="text-gold" />, title: 'Premium products',      desc: 'Professional-grade colour and care for lasting, healthy results.' },
                  { icon: <Calendar size={16} className="text-gold" />, title: 'Easy online booking',   desc: 'Book anytime via Fresha or WhatsApp — no hold music, no fuss.' },
                ].map((feature, i) => (
                  <AnimateOnScroll key={feature.title} delay={i * 90} direction="right">
                    <div className="bg-ivory-50 rounded-xl p-5 border border-ivory-300 hover:border-gold/30 hover:shadow-warm-sm transition-all duration-300">
                      <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center mb-3">
                        {feature.icon}
                      </div>
                      <h3 className="font-semibold text-charcoal text-sm mb-1">{feature.title}</h3>
                      <p className="text-stone-warm text-xs leading-relaxed">{feature.desc}</p>
                    </div>
                  </AnimateOnScroll>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. GALLERY PREVIEW ──────────────────────────────────────────────── */}
      <section className="section-charcoal py-20 sm:py-28 texture-overlay" aria-labelledby="gallery-heading" id="gallery">
        <div className="relative z-10 container-wide">
          <AnimateOnScroll>
            <SectionHeader eyebrow="Our Work" title="The Parted lookbook" subtitle="A curated selection from our portfolio. Every look crafted with care." light />
          </AnimateOnScroll>

          {/* Masonry-style grid */}
          <div className="mt-14 columns-2 md:columns-3 gap-3 space-y-3">
            {IMAGES.gallery.slice(0, 6).map((img, i) => (
              <AnimateOnScroll key={img.caption} delay={i * 55} className="break-inside-avoid">
                <Link href="/gallery" aria-label={`View gallery — ${img.caption}`}>
                  <div className="relative overflow-hidden rounded-xl group cursor-pointer">
                    <div className={`relative ${IMAGES.galleryMeta[i]?.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'} overflow-hidden`}>
                      <Image
                        src={img.src}
                        alt={img.caption}
                        fill
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/25 transition-colors duration-400" />
                      <span className="absolute bottom-3 left-3 right-3 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-wide">
                        {img.caption}
                      </span>
                    </div>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 border border-gold/50 hover:border-gold text-gold hover:text-gold-light px-8 py-4 rounded-full text-sm font-semibold tracking-wide transition-all duration-300"
            >
              Explore full gallery <ArrowRight size={15} />
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── 7. TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="section-ivory py-20 sm:py-28" aria-labelledby="testimonials-heading" id="testimonials">
        <div className="container-wide">
          <AnimateOnScroll>
            <SectionHeader
              eyebrow="Client Stories"
              title="Loved in Windhoek"
              subtitle="Real words from real clients. We let our work — and their experience — speak for itself."
            />
          </AnimateOnScroll>
          <div className="mt-14 px-8">
            <TestimonialsCarousel />
          </div>
        </div>
      </section>

      {/* ── 8. BOOKING CTA BANNER ───────────────────────────────────────────── */}
      <section className="relative py-24 sm:py-32 overflow-hidden texture-overlay" aria-label="Book your appointment" id="book">
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.hero2}
            alt="Salon atmosphere background"
            fill
            sizes="100vw"
            className="object-cover"
          />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/60 to-charcoal/75" />
          <div className="absolute inset-0 bg-[#3a1f00]/8" />
        </div>
        <div className="relative z-10 text-center text-white max-w-2xl mx-auto px-6">
          <AnimateOnScroll>
            <p className="text-gold/90 text-[10px] font-semibold tracking-[0.28em] uppercase mb-4">Ready for your next look?</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight mb-5">
              Your appointment
              <em className="block not-italic text-gold-light mt-1">is waiting.</em>
            </h2>
            <p className="text-white/65 mb-9 leading-relaxed text-sm sm:text-base">
              Book online in seconds via Fresha, or send us a WhatsApp. We&apos;re here Monday to Saturday — no long waits, no hard sells.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={LINKS.freshaLadies}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold hover:bg-gold-deep text-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-gold hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <Calendar size={15} /> Book Ladies
              </a>
              <a
                href={LINKS.freshaMen}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/30 text-white hover:bg-white/10 hover:border-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Scissors size={15} /> Book Men
              </a>
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 hover:border-white/40 text-white/75 hover:text-white px-7 py-3.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-2"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── 9. HOURS + MAP ──────────────────────────────────────────────────── */}
      <section className="section-sand py-20 sm:py-28" aria-labelledby="hours-heading" id="location">
        <div className="container-wide">
          <AnimateOnScroll>
            <SectionHeader
              eyebrow="Visit Us"
              title="Where to find Parted"
              subtitle="Conveniently located in Suiderhof, Windhoek — easy to reach, easy to love."
            />
          </AnimateOnScroll>

          <div className="mt-14 grid lg:grid-cols-2 gap-8">
            {/* Hours card */}
            <AnimateOnScroll direction="left">
              <div className="bg-ivory-50 rounded-2xl p-8 shadow-warm-sm border border-ivory-300 h-full">
                <h3 className="font-serif text-xl text-charcoal font-semibold mb-6 flex items-center gap-2">
                  <Clock size={16} className="text-gold" /> Opening Hours
                </h3>
                <ul className="space-y-2.5">
                  {HOURS.map(h => {
                    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
                    const isToday = h.day === today
                    return (
                      <li key={h.day} className={`flex justify-between items-center py-2.5 border-b border-ivory-300 last:border-b-0`}>
                        <span className={`text-sm ${isToday ? 'text-charcoal font-semibold' : 'text-stone-warm'}`}>
                          {h.day}
                          {isToday && <span className="ml-2 text-[10px] bg-gold/12 text-gold-deep px-2 py-0.5 rounded-full border border-gold/20">Today</span>}
                        </span>
                        <span className={`text-sm ${!h.open ? 'text-blush-deep' : isToday ? 'text-charcoal font-semibold' : 'text-charcoal/65'}`}>
                          {h.hours}
                        </span>
                      </li>
                    )
                  })}
                </ul>

                {/* Contact mini-links */}
                <div className="mt-6 pt-6 border-t border-ivory-300 space-y-3">
                  <a href={`tel:${BRAND.phone}`} className="flex items-center gap-3 text-sm text-stone-warm hover:text-gold-deep transition-colors">
                    <Phone size={14} className="text-gold" /> {BRAND.phone}
                  </a>
                  <a href={LINKS.mapsLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-stone-warm hover:text-gold-deep transition-colors">
                    <MapPin size={14} className="text-gold" /> {BRAND.address}
                  </a>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Directions card */}
            <AnimateOnScroll direction="right">
              <div className="bg-ivory-50 rounded-2xl p-8 shadow-warm-sm border border-ivory-300 h-full flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl text-charcoal font-semibold mb-4 flex items-center gap-2">
                    <MapPin size={16} className="text-gold" /> Getting Here
                  </h3>
                  <p className="text-stone-warm text-sm leading-relaxed mb-6">
                    We are located at <strong className="text-charcoal">Sipres Street 10, Suiderhof</strong> in Windhoek. Easy to find, with parking available nearby.
                  </p>
                </div>
                <div className="space-y-3">
                  <a
                    href={LINKS.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-charcoal hover:bg-charcoal-soft text-ivory-100 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-warm-md"
                  >
                    <MapPin size={15} /> Open in Google Maps
                  </a>
                  <a
                    href={LINKS.osmLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 border border-ivory-400 hover:border-gold text-charcoal hover:text-gold-deep py-3.5 rounded-full text-sm font-medium transition-all duration-300"
                  >
                    View on OpenStreetMap
                  </a>
                  <Link
                    href="/contact"
                    className="w-full flex items-center justify-center gap-2 text-stone-warm hover:text-gold-deep py-2 text-sm transition-colors"
                  >
                    More location details <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ── 10. FAQ ─────────────────────────────────────────────────────────── */}
      <section className="section-warm py-20 sm:py-28" aria-labelledby="faq-heading" id="faq">
        <div className="container-narrow">
          <AnimateOnScroll>
            <SectionHeader
              eyebrow="Got questions?"
              title="Frequently asked"
              subtitle="Everything you need to know before your next visit."
            />
          </AnimateOnScroll>
          <div className="mt-12">
            <FaqAccordion faqs={FAQS} />
          </div>
          <AnimateOnScroll className="mt-10 text-center">
            <p className="text-stone-warm text-sm mb-4">Still have questions?</p>
            <a
              href={LINKS.whatsappInquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-ivory-400 hover:border-gold text-charcoal hover:text-gold-deep px-6 py-3 rounded-full text-sm font-medium transition-all duration-300"
            >
              <MessageCircle size={14} /> Chat with us on WhatsApp
            </a>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
