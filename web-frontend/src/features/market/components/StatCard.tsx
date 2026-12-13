import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'
import { SourceNote } from '@/components/shared/SourceNote'

import type { MarketStat } from '../types'

/** Large sourced figure on dark glass. The final number is in the HTML; no count-up. */
export function StatCard({ stat }: { stat: MarketStat }) {
  return (
    <GlassCard variant="dark" className="flex h-full flex-col">
      <IconTile icon={stat.icon} tone="inverted" size="md" />
      <p className="mt-6 flex flex-wrap items-baseline gap-x-2 font-heading text-white">
        <span className="text-5xl leading-none font-semibold tracking-tight tabular-nums lg:text-6xl">
          {stat.approximate ? (
            <>
              <span aria-hidden="true" className="text-brand-300">
                ~
              </span>
              <span className="sr-only">about </span>
            </>
          ) : null}
          {stat.value}
        </span>
        {stat.unit ? (
          <span className="text-2xl leading-none font-semibold tracking-tight text-brand-200 lg:text-3xl">
            {stat.unit}
          </span>
        ) : null}
      </p>
      {stat.equivalent ? (
        <p className="mt-2 text-sm font-medium text-brand-200">{stat.equivalent}</p>
      ) : null}
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/80">{stat.label}</p>
      <SourceNote sources={stat.sources} tone="inverted" className="mt-auto pt-6" />
    </GlassCard>
  )
}
