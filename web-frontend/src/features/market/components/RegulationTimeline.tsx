import { Reveal } from '@/components/shared/Reveal'
import { cn } from '@/lib/utils'

import type { RegulationMilestone } from '../types'

interface RegulationTimelineProps {
  label: string
  milestones: readonly RegulationMilestone[]
  className?: string
}

/** Horizontal strip from `sm` up, vertical below. Connectors are decorative. */
export function RegulationTimeline({ label, milestones, className }: RegulationTimelineProps) {
  const labelId = 'market-timeline-label'

  return (
    <div className={className}>
      <p id={labelId} className="text-xs font-semibold tracking-wide text-white/70 uppercase">
        {label}
      </p>
      <ol aria-labelledby={labelId} className="mt-5 grid gap-6 sm:grid-cols-3 sm:gap-4">
        {milestones.map((milestone, index) => {
          const isLast = index === milestones.length - 1
          return (
            <Reveal
              as="li"
              key={milestone.id}
              delay={index * 90}
              className="relative pl-7 sm:pt-7 sm:pl-0"
            >
              {isLast ? null : (
                <span
                  aria-hidden="true"
                  className="absolute top-4 -bottom-6 left-[5px] w-px bg-white/20 sm:top-[5px] sm:bottom-auto sm:left-4 sm:h-px sm:w-full"
                />
              )}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute top-1 left-0 size-[11px] rounded-full border-2 sm:top-0',
                  isLast ? 'border-brand-300 bg-brand-300' : 'border-brand-300 bg-brand-950',
                )}
              />
              <p className="text-sm font-semibold text-brand-200">{milestone.date}</p>
              <p className="mt-1 font-semibold text-white">{milestone.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-white/75">{milestone.description}</p>
            </Reveal>
          )
        })}
      </ol>
    </div>
  )
}
