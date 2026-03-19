import type { Metadata } from 'next'
import './globals.css'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp'
import { StickyBookingBar } from '@/components/layout/StickyBookingBar'

export const metadata: Metadata = {
  title: 'Parted | Premium Hair Salon in Windhoek, Namibia',
  description:
    "Windhoek's most trusted hair salon. Expert balayage, colour, cutting, styling, and treatments. Book your appointment online via Fresha or chat with us on WhatsApp.",
  keywords: [
    'hair salon windhoek', 'balayage windhoek', 'hair colour namibia',
    'Parted salon', 'bridal hair windhoek', 'suiderhof salon',
  ],
  openGraph: {
    title: 'Parted | Premium Hair Salon in Windhoek',
    description: 'Hair that feels like you, only better. Windhoek\'s home of expert colour, styling, and care.',
    type: 'website',
    locale: 'en_NA',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <StickyBookingBar />
      </body>
    </html>
  )
}
