import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'

import type { ServiceItem } from '../types'

interface ServiceCardProps {
  service: ServiceItem
}

/** A compact bento tile: icon, title, one-line summary and short tags. */
export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <GlassCard className="flex h-full flex-col p-6 lg:p-6">
      <IconTile icon={service.icon} />
      <h3 className="mt-5 text-lg font-semibold tracking-tight">{service.title}</h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
        {service.summary}
      </p>
      <ul className="mt-auto flex flex-wrap gap-2 pt-5">
        {service.points.map((point) => (
          <li
            key={point}
            className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
          >
            {point}
          </li>
        ))}
      </ul>
    </GlassCard>
  )
}
