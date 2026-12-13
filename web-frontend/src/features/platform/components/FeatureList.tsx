import { IconTile } from '@/components/shared/IconTile'
import { cn } from '@/lib/utils'

import type { PlatformFeature } from '../types'

interface FeatureListProps {
  features: readonly PlatformFeature[]
  iconTone?: 'brand' | 'neutral'
  /** Two columns from the `sm` breakpoint. */
  twoColumn?: boolean
  className?: string
}

export function FeatureList({
  features,
  iconTone = 'brand',
  twoColumn = false,
  className,
}: FeatureListProps) {
  return (
    <ul className={cn('grid gap-x-6 gap-y-5', twoColumn && 'sm:grid-cols-2', className)}>
      {features.map((feature) => (
        <li key={feature.id} className="flex gap-3.5">
          <IconTile icon={feature.icon} tone={iconTone} size="sm" />
          <div className="min-w-0">
            <p className="text-[0.9375rem] leading-snug font-semibold text-foreground">
              {feature.title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {feature.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
