import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'

import type { BusinessPointList } from '../types'

interface BusinessPointCardProps {
  list: BusinessPointList
}

/** A titled list of points with icons, used for "Go-to-market" and "Why it compounds". */
export function BusinessPointCard({ list }: BusinessPointCardProps) {
  return (
    <GlassCard className="h-full">
      <h3 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">
        {list.title}
      </h3>
      <ul className="mt-6 flex flex-col gap-6">
        {list.points.map((point) => (
          <li key={point.id} className="flex items-start gap-4">
            <IconTile icon={point.icon} size="sm" />
            <div className="min-w-0">
              <p className="font-semibold text-foreground">{point.title}</p>
              <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">
                {point.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </GlassCard>
  )
}
