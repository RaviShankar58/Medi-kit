import { IconTile } from '@/components/shared/IconTile'
import { cn } from '@/lib/utils'

import type { AudienceBase } from '../types'

interface AudienceHeaderProps {
  offer: AudienceBase
  tone?: 'default' | 'inverted'
}

/** Clear audience label (h3) above the headline, so each panel is unmistakable. */
export function AudienceHeader({ offer, tone = 'default' }: AudienceHeaderProps) {
  const inverted = tone === 'inverted'
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <IconTile icon={offer.icon} tone={inverted ? 'inverted' : 'brand'} />
        <div>
          <h3
            id={`${offer.anchorId}-title`}
            className={cn(
              'text-lg font-semibold tracking-tight md:text-xl',
              inverted ? 'text-white' : 'text-foreground',
            )}
          >
            {offer.label}
          </h3>
          <p className={cn('text-sm', inverted ? 'text-white/75' : 'text-muted-foreground')}>
            {offer.audience}
          </p>
        </div>
      </div>
      <p
        className={cn(
          'text-2xl leading-tight font-semibold tracking-tight wrap-break-word md:text-[1.75rem]',
          inverted ? 'text-white' : 'text-foreground',
        )}
      >
        {offer.headline}
      </p>
      <p
        className={cn(
          'text-[0.9375rem] leading-relaxed',
          inverted ? 'text-white/75' : 'text-muted-foreground',
        )}
      >
        {offer.summary}
      </p>
    </div>
  )
}
