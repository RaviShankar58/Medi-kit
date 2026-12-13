import { ArrowRight, Check } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon'
import { buttonVariants } from '@/components/ui/button'
import { kitPricing, kitSharedFeatures, kitsCta } from '@/data/kits'
import { cn } from '@/lib/utils'

import type { KitTier } from '../types'
import { formatPriceBand } from '../utils'

interface KitTierCardProps {
  tier: KitTier
  /** Show the indicative price band; otherwise "Price on request". */
  showPrice: boolean
}

/**
 * One kit option in the Kits carousel: a tinted header (icon, audience, name), the price, the
 * typical contents, what every kit includes, and a WhatsApp quote button.
 */
export function KitTierCard({ tier, showPrice }: KitTierCardProps) {
  const titleId = `kit-${tier.id}-title`
  const Icon = tier.icon

  return (
    <GlassCard
      interactive
      role="group"
      aria-labelledby={titleId}
      className="flex w-full flex-col overflow-hidden p-0 md:p-0"
    >
      <div className="relative overflow-hidden bg-linear-to-br from-brand-100 via-brand-50 to-white/40 px-6 pt-6 pb-5">
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(var(--color-brand-300)_1px,transparent_1px)] [background-size:14px_14px] opacity-40"
        />
        <Icon
          aria-hidden="true"
          strokeWidth={1.25}
          className="absolute -right-5 -bottom-7 size-32 -rotate-12 text-brand-600/15"
        />

        <div className="relative flex items-center justify-between gap-3">
          <IconTile icon={tier.icon} size="lg" />
          <span className="rounded-full bg-white/85 px-2.5 py-1 text-xs font-semibold text-brand-700 shadow-sm ring-1 ring-brand-100">
            {tier.tag}
          </span>
        </div>
        <h3 id={titleId} className="relative mt-5 text-xl font-semibold tracking-tight">
          {tier.name}
        </h3>
        <p className="relative mt-1 text-sm leading-relaxed text-muted-foreground">
          {tier.suitedFor}
        </p>
      </div>

      <div className="flex flex-1 flex-col px-6 pt-5 pb-6">
        {showPrice ? (
          <div>
            <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
              {kitPricing.label}
            </p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                {formatPriceBand(tier.priceBand)}
              </span>
              <span className="text-sm text-muted-foreground">{kitPricing.unit}</span>
            </p>
          </div>
        ) : (
          <p className="text-xl font-semibold tracking-tight text-foreground">
            {kitPricing.onRequest}
          </p>
        )}

        <h4 className="mt-5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Typical contents
        </h4>
        <ul className="mt-2.5 space-y-2">
          {tier.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5 text-sm leading-snug text-foreground/80">
              <Check
                aria-hidden="true"
                strokeWidth={2.75}
                className="mt-0.5 size-3.5 shrink-0 text-primary"
              />
              {highlight}
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2 border-t border-foreground/8 pt-4">
          {kitSharedFeatures.map(({ id, label, icon: FeatureIcon }) => (
            <li
              key={id}
              className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
            >
              <FeatureIcon aria-hidden="true" className="size-3.5" />
              {label}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <a
            href={kitsCta.href}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            className={cn(buttonVariants({ size: 'lg' }), 'w-full')}
          >
            <WhatsAppIcon className="size-[1.125rem]" />
            {kitsCta.label}
            <span className="sr-only"> for the {tier.name} (opens WhatsApp in a new tab)</span>
            <ArrowRight
              aria-hidden="true"
              className="transition-transform duration-200 group-hover/button:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </GlassCard>
  )
}
