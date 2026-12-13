import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'
import { SourceNote } from '@/components/shared/SourceNote'

import type { MarketFact } from '../types'

export function MarketFactCard({ fact }: { fact: MarketFact }) {
  return (
    <GlassCard variant="dark" className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <IconTile icon={fact.icon} tone="inverted" size="md" />
        {fact.tag ? (
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-200 ring-1 ring-white/15">
            {fact.tag}
          </span>
        ) : null}
      </div>
      <h3 className="mt-5 text-lg font-semibold tracking-tight text-white md:text-xl">
        {fact.title}
      </h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/80">{fact.body}</p>
      <SourceNote sources={fact.sources} tone="inverted" className="mt-auto pt-6" />
    </GlassCard>
  )
}
