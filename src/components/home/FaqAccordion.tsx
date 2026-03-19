'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'

interface Faq {
  question: string
  answer: string
}

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => {
        const isOpen = open === i
        return (
          <AnimateOnScroll key={i} delay={i * 50}>
            <div
              className={cn(
                'border rounded-xl transition-all duration-300',
                isOpen
                  ? 'border-gold/40 bg-ivory-50 shadow-warm-sm'
                  : 'border-ivory-300 bg-ivory-50/70 hover:border-ivory-400'
              )}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-xl"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
              >
                <span className={cn(
                  'font-sans text-sm sm:text-base font-semibold transition-colors duration-200',
                  isOpen ? 'text-charcoal' : 'text-charcoal/80'
                )}>
                  {faq.question}
                </span>
                <ChevronDown
                  size={18}
                  className={cn(
                    'text-gold shrink-0 transition-transform duration-300',
                    isOpen ? 'rotate-180' : 'rotate-0'
                  )}
                />
              </button>

              <div
                id={`faq-answer-${i}`}
                role="region"
                aria-labelledby={`faq-question-${i}`}
                className={cn(
                  'overflow-hidden transition-all duration-400',
                  isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                )}
              >
                <p className="px-6 pb-5 text-stone-warm text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          </AnimateOnScroll>
        )
      })}
    </div>
  )
}
