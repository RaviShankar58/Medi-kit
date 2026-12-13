import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'

import type { TeamPillar } from '../types'

interface TeamPillarCardProps {
  pillar: TeamPillar
}

export function TeamPillarCard({ pillar }: TeamPillarCardProps) {
  return (
    <GlassCard className="flex h-full flex-col gap-5">
      <IconTile icon={pillar.icon} size="lg" />
      <div className="flex flex-col gap-1.5">
        <h3 className="text-sm font-semibold tracking-wide text-brand-700 uppercase">
          {pillar.title}
        </h3>
        <p className="text-xl font-semibold tracking-tight wrap-break-word text-foreground xl:text-2xl">
          {pillar.highlight}
        </p>
      </div>
      <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">{pillar.description}</p>
    </GlassCard>
  )
}
