import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn(centered ? 'text-center' : 'text-left', className)}>
      {eyebrow && (
        <p className={cn(
          'text-xs font-semibold tracking-[0.2em] uppercase mb-3',
          light ? 'text-gold-light' : 'text-gold-deep'
        )}>
          {eyebrow}
        </p>
      )}
      <h2 className={cn(
        'font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight',
        light ? 'text-ivory-100' : 'text-charcoal'
      )}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn(
          'mt-4 text-base sm:text-lg leading-relaxed max-w-2xl',
          centered && 'mx-auto',
          light ? 'text-cream-200/80' : 'text-stone-warm'
        )}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
