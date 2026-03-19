import { cn } from '@/lib/utils'
import { ImageIcon } from 'lucide-react'

interface ImagePlaceholderProps {
  label: string
  aspectRatio?: string
  className?: string
  overlayText?: string
}

export function ImagePlaceholder({
  label,
  aspectRatio = 'aspect-[4/3]',
  className,
  overlayText,
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden bg-gradient-to-br from-cream-200 via-cream-300 to-blush-light',
        aspectRatio,
        className
      )}
      aria-label={`Image placeholder: ${label}`}
      role="img"
    >
      {/* Decorative texture pattern */}
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(180,160,140,0.3) 10px,
            rgba(180,160,140,0.3) 11px
          )`
        }}
      />
      {/* Center label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4">
        <ImageIcon className="w-6 h-6 text-stone-warm/60" />
        <p className="text-xs text-stone-warm/80 font-medium text-center font-mono tracking-wider bg-white/50 px-2 py-1 rounded">
          {label}
        </p>
        {overlayText && (
          <p className="text-xs text-stone-mid/60 text-center">
            {overlayText}
          </p>
        )}
      </div>
    </div>
  )
}
