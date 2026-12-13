import type { ReactNode } from 'react'

import { GlassCard } from '@/components/shared/GlassCard'
import { cn } from '@/lib/utils'

import type { PlatformFeature } from '../types'
import { FeatureList } from './FeatureList'

interface FeatureGroupCardProps {
  title: string
  description?: string
  features: readonly PlatformFeature[]
  variant?: 'strong' | 'tint' | 'subtle'
  iconTone?: 'brand' | 'neutral'
  twoColumn?: boolean
  /** Shown above the title, e.g. a status badge. */
  badge?: ReactNode
  className?: string
  listClassName?: string
}

export function FeatureGroupCard({
  title,
  description,
  features,
  variant = 'strong',
  iconTone = 'brand',
  twoColumn = false,
  badge,
  className,
  listClassName,
}: FeatureGroupCardProps) {
  return (
    <GlassCard variant={variant} className={cn('flex h-full flex-col', className)}>
      {badge ? <div className="mb-4">{badge}</div> : null}
      <h3 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">{title}</h3>
      {description ? (
        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
      <FeatureList
        features={features}
        iconTone={iconTone}
        twoColumn={twoColumn}
        className={cn('mt-6', listClassName)}
      />
    </GlassCard>
  )
}
