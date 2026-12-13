import { IconTile } from '@/components/shared/IconTile'
import { cn } from '@/lib/utils'

import type { HeroProofPoint } from '../types'

interface HeroProofStripProps {
  label: string
  items: readonly HeroProofPoint[]
  className?: string
}

/** Four short service promises under the hero CTAs. */
export function HeroProofStrip({ label, items, className }: HeroProofStripProps) {
  return (
    <ul
      aria-label={label}
      className={cn(
        'grid w-full grid-cols-2 gap-x-4 gap-y-5 border-t border-foreground/8 pt-8 md:grid-cols-4 lg:grid-cols-2',
        className,
      )}
    >
      {items.map((item) => (
        <li key={item.id} className="flex min-w-0 items-start gap-3">
          <IconTile icon={item.icon} tone="neutral" size="sm" className="text-brand-700" />
          <p className="flex min-w-0 flex-col text-sm leading-snug">
            <span className="font-semibold text-foreground">{item.title}</span>
            <span className="text-muted-foreground">{item.detail}</span>
          </p>
        </li>
      ))}
    </ul>
  )
}
