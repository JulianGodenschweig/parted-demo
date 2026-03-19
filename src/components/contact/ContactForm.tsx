'use client'

import { LINKS } from '@/lib/constants'

export function ContactForm() {
  return (
    <form
      className="bg-ivory-50 rounded-2xl p-8 sm:p-10 shadow-warm-sm border border-ivory-300 space-y-5"
      aria-label="Contact form"
      onSubmit={(e) => {
        e.preventDefault()
        // TODO: wire to form backend / email service (e.g. Resend, FormSpree)
        alert('Thank you! We will get back to you shortly.')
      }}
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-charcoal mb-1.5">
            Full name <span className="text-blush-deep">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className="w-full border border-ivory-300 rounded-xl px-4 py-3 text-sm text-charcoal bg-ivory-50 placeholder-stone-warm/50 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-charcoal mb-1.5">
            Phone number
          </label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="+264 xx xxx xxxx"
            className="w-full border border-ivory-300 rounded-xl px-4 py-3 text-sm text-charcoal bg-ivory-50 placeholder-stone-warm/50 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-charcoal mb-1.5">
          Email address <span className="text-blush-deep">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="w-full border border-ivory-300 rounded-xl px-4 py-3 text-sm text-charcoal bg-ivory-50 placeholder-stone-warm/50 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors"
        />
      </div>

      <div>
        <label htmlFor="contact-service" className="block text-sm font-medium text-charcoal mb-1.5">
          Service interest
        </label>
        <select
          id="contact-service"
          name="service"
          defaultValue=""
          className="w-full border border-ivory-300 rounded-xl px-4 py-3 text-sm text-charcoal bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors"
        >
          <option value="">Select a service…</option>
          <option>Balayage</option>
          <option>Highlights</option>
          <option>Tint / Full Colour</option>
          <option>Ladies Cut &amp; Style</option>
          <option>Upstyle / Bridal</option>
          <option>MK Treatment</option>
          <option>Botox (Hair)</option>
          <option>Perms</option>
          <option>Parted Beauty</option>
          <option>Kids Menu</option>
          <option>Something else</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-charcoal mb-1.5">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Tell us a little more — preferred dates, any hair concerns, or questions…"
          className="w-full border border-ivory-300 rounded-xl px-4 py-3 text-sm text-charcoal bg-ivory-50 placeholder-stone-warm/50 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-gold hover:bg-gold-deep text-white py-4 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-gold hover:-translate-y-0.5"
      >
        Send message
      </button>

      <p className="text-stone-warm/55 text-xs text-center">
        Prefer to chat immediately?{' '}
        <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="text-gold-deep hover:underline">
          WhatsApp us instead →
        </a>
      </p>
    </form>
  )
}
