import type { LucideIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

type IconTone = 'brand' | 'warning' | 'alert' | 'neutral' | 'inverted'

const toneClass: Record<IconTone, string> = {
  brand:
    'bg-gradient-to-b from-brand-400 to-brand-600 text-white shadow-[0_8px_20px_-8px_var(--color-brand-600)]',
  warning:
    'bg-gradient-to-b from-amber-300 to-amber-500 text-amber-950 shadow-[0_8px_20px_-8px_var(--color-amber-500)]',
  alert:
    'bg-gradient-to-b from-rose-400 to-rose-600 text-white shadow-[0_8px_20px_-8px_var(--color-rose-600)]',
  neutral: 'glass-subtle text-foreground',
  inverted: 'bg-white/12 text-white ring-1 ring-white/20',
}

interface IconTileProps {
  icon: LucideIcon
  tone?: IconTone
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeClass = {
  sm: 'size-9 rounded-xl [&_svg]:size-4',
  md: 'size-11 rounded-2xl [&_svg]:size-5',
  lg: 'size-14 rounded-2xl [&_svg]:size-6',
} as const

/** Decorative icon in a rounded tile (iOS app-icon style). Always pair with visible text. */
export function IconTile({ icon: Icon, tone = 'brand', size = 'md', className }: IconTileProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center',
        sizeClass[size],
        toneClass[tone],
        className,
      )}
    >
      <Icon strokeWidth={2} />
    </span>
  )
}
