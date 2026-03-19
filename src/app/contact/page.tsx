import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import FaqAccordion from '@/components/home/FaqAccordion'
import { ContactForm } from '@/components/contact/ContactForm'
import MapWrapper from '@/components/contact/MapWrapper'
import { BRAND, LINKS, HOURS } from '@/lib/constants'
import { MapPin, Phone, Mail, Clock, Calendar, MessageCircle, ArrowRight, ExternalLink } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact & Book | Parted Hair Salon Windhoek',
  description: 'Book your appointment at Parted Salon in Windhoek. Book via Fresha, chat on WhatsApp, or find us in Suiderhof. Mon–Fri 08:00–17:00, Sat 08:00–13:00.',
}

const bookingFaqs = [
  {
    question: 'How do I book an appointment?',
    answer: "Book online anytime via Fresha — you'll see live availability and can confirm your slot instantly. Alternatively, send us a WhatsApp message and we'll get you booked in personally.",
  },
  {
    question: 'Do you take walk-ins?',
    answer: "Walk-ins are welcome if we have availability, but we strongly recommend booking ahead — especially for colour services and on weekends. WhatsApp us on the day to check current slots.",
  },
  {
    question: 'What should I expect at a colour consultation?',
    answer: "It's a relaxed, no-pressure conversation about your hair history, current condition, and the look you're after. We'll be honest about what's achievable and recommend the best path forward.",
  },
  {
    question: 'How do I book bridal hair?',
    answer: "WhatsApp us with your wedding date as early as possible. We recommend a trial at least 4–6 weeks before your day so we can perfect the look together.",
  },
  {
    question: 'Is there parking at the salon?',
    answer: "Yes — there is convenient parking available at or near our Suiderhof location. We'll confirm the exact details when you book.",
  },
  {
    question: "What's your cancellation policy?",
    answer: "We ask for at least 24 hours' notice if you need to cancel or reschedule. This allows us to offer the slot to another client. WhatsApp us and we'll sort it out — no judgement.",
  },
]

export default function ContactPage() {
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
            <p className="text-gold/80 text-[10px] font-semibold tracking-[0.28em] uppercase mb-4">Get in touch</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory-100 font-semibold leading-tight mb-5">
              Contact &amp; book
            </h1>
            <p className="text-ivory-300/60 text-base sm:text-lg leading-relaxed max-w-lg mx-auto">
              Whether you&apos;re ready to book or just have a question, we&apos;re easy to reach.
            </p>
          </AnimateOnScroll>
        </div>
        <div className="h-px absolute bottom-0 left-0 right-0 bg-gradient-to-r from-transparent via-gold/30 to-transparent z-10" />
      </section>

      {/* ── Primary CTAs ──────────────────────────────────────────────────── */}
      <section className="section-ivory py-14 sm:py-18" aria-label="Booking options">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 gap-5">
            {/* Fresha card */}
            <AnimateOnScroll direction="left">
              <a
                href={LINKS.freshaBook}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-charcoal text-ivory-100 rounded-2xl p-8 sm:p-10 flex flex-col gap-5 hover:bg-charcoal-soft transition-colors duration-300 hover:shadow-warm-lg h-full border border-charcoal/50"
              >
                {/* Subtle grain on dark card */}
                <div className="absolute inset-0 rounded-2xl opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
                <div className="relative z-10 w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center border border-gold/25">
                  <Calendar className="text-gold w-5 h-5" />
                </div>
                <div className="relative z-10">
                  <h2 className="font-serif text-2xl font-semibold mb-2">Book via Fresha</h2>
                  <p className="text-ivory-300/65 text-sm leading-relaxed">
                    See live availability, choose your service, and confirm your slot instantly — no back and forth.
                  </p>
                </div>
                <div className="relative z-10 flex items-center gap-2 text-gold text-sm font-semibold group-hover:gap-4 transition-all duration-300 mt-auto">
                  Open Fresha <ArrowRight size={15} />
                </div>
              </a>
            </AnimateOnScroll>

            {/* WhatsApp card */}
            <AnimateOnScroll direction="right">
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-[#1a8a42] text-white rounded-2xl p-8 sm:p-10 flex flex-col gap-5 hover:bg-[#157a38] transition-colors duration-300 hover:shadow-warm-lg h-full"
              >
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="text-white w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold mb-2">Chat on WhatsApp</h2>
                  <p className="text-white/75 text-sm leading-relaxed">
                    Questions, consultations, or bridal enquiries — we&apos;re real people and we reply promptly.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-white text-sm font-semibold group-hover:gap-4 transition-all duration-300 mt-auto">
                  Open WhatsApp <ArrowRight size={15} />
                </div>
              </a>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ── Location, Hours & Map ──────────────────────────────────────────── */}
      <section className="section-sand py-14 sm:py-20" aria-labelledby="location-heading">
        <div className="container-wide">
          <AnimateOnScroll>
            <h2 id="location-heading" className="font-serif text-3xl sm:text-4xl text-charcoal font-semibold text-center mb-12">
              Find us in Windhoek
            </h2>
          </AnimateOnScroll>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Info column */}
            <AnimateOnScroll direction="left" className="flex flex-col gap-4">
              {/* Address */}
              <div className="bg-ivory-50 rounded-2xl p-6 border border-ivory-300 shadow-warm-sm">
                <h3 className="font-serif text-sm font-semibold text-charcoal mb-3 flex items-center gap-2">
                  <MapPin size={14} className="text-gold" /> Location
                </h3>
                <p className="text-stone-warm text-sm leading-relaxed mb-3">{BRAND.address}</p>
                <a
                  href={LINKS.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-gold-deep text-xs font-semibold hover:gap-3 transition-all duration-300"
                >
                  Get directions <ArrowRight size={11} />
                </a>
              </div>

              {/* Phone */}
              <div className="bg-ivory-50 rounded-2xl p-6 border border-ivory-300 shadow-warm-sm">
                <h3 className="font-serif text-sm font-semibold text-charcoal mb-3 flex items-center gap-2">
                  <Phone size={14} className="text-gold" /> Call or WhatsApp
                </h3>
                <a href={`tel:${BRAND.phone}`} className="text-stone-warm text-sm hover:text-gold-deep transition-colors">
                  {BRAND.phone}
                </a>
              </div>

              {/* Email */}
              <div className="bg-ivory-50 rounded-2xl p-6 border border-ivory-300 shadow-warm-sm">
                <h3 className="font-serif text-sm font-semibold text-charcoal mb-3 flex items-center gap-2">
                  <Mail size={14} className="text-gold" /> Email
                </h3>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-stone-warm text-sm hover:text-gold-deep transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </div>

              {/* Hours */}
              <div className="bg-ivory-50 rounded-2xl p-6 border border-ivory-300 shadow-warm-sm">
                <h3 className="font-serif text-sm font-semibold text-charcoal mb-3 flex items-center gap-2">
                  <Clock size={14} className="text-gold" /> Opening Hours
                </h3>
                <ul className="space-y-1.5">
                  {HOURS.map(h => {
                    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
                    const isToday = h.day === today
                    return (
                      <li key={h.day} className="flex justify-between text-xs gap-4">
                        <span className={isToday ? 'font-semibold text-charcoal' : 'text-stone-warm'}>
                          {h.day}
                          {isToday && <span className="ml-1.5 bg-gold/10 text-gold-deep text-[9px] px-1.5 py-0.5 rounded-full border border-gold/20">Today</span>}
                        </span>
                        <span className={!h.open ? 'text-blush-deep' : isToday ? 'font-semibold text-charcoal' : 'text-charcoal/65'}>
                          {h.hours}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </AnimateOnScroll>

            {/* Map — spans 2 columns */}
            <AnimateOnScroll direction="right" className="lg:col-span-2">
              <div className="rounded-2xl overflow-hidden shadow-warm-md border border-ivory-300 h-full min-h-[420px]">
                <MapWrapper />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ── Contact Form ──────────────────────────────────────────────────── */}
      <section className="section-ivory py-14 sm:py-20" aria-labelledby="form-heading">
        <div className="container-tight">
          <AnimateOnScroll>
            <div className="text-center mb-10">
              <p className="eyebrow mb-3">Send us a message</p>
              <h2 id="form-heading" className="font-serif text-3xl sm:text-4xl text-charcoal font-semibold mb-3">
                We&apos;d love to hear from you
              </h2>
              <p className="text-stone-warm text-sm">
                Fill in the form and we&apos;ll get back to you as soon as possible — usually same day.
              </p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll>
            <ContactForm />
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Facebook CTA ──────────────────────────────────────────────────── */}
      <section className="section-sand py-12 sm:py-14">
        <div className="container-narrow text-center">
          <AnimateOnScroll>
            <p className="font-serif text-xl text-charcoal font-semibold mb-3">Follow us on Facebook</p>
            <p className="text-stone-warm text-sm mb-6">Stay up to date with our latest work, promotions, and behind-the-chair moments.</p>
            <a
              href={LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-[#1565D8] text-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-warm-md"
            >
              <ExternalLink size={14} /> Visit Parted on Facebook
            </a>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Booking FAQ ───────────────────────────────────────────────────── */}
      <section className="section-ivory py-14 sm:py-20" aria-labelledby="booking-faq-heading">
        <div className="container-narrow">
          <AnimateOnScroll>
            <div className="text-center mb-10">
              <p className="eyebrow mb-3">FAQs</p>
              <h2 id="booking-faq-heading" className="font-serif text-3xl sm:text-4xl text-charcoal font-semibold">
                Booking questions answered
              </h2>
            </div>
          </AnimateOnScroll>
          <FaqAccordion faqs={bookingFaqs} />
        </div>
      </section>
    </>
  )
}
