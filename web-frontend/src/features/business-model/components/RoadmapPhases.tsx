import { Circle, CircleDot } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { Reveal } from '@/components/shared/Reveal'
import { cn } from '@/lib/utils'

import type { RoadmapContent, RoadmapPhase } from '../types'

function PhaseStatus({ phase }: { phase: RoadmapPhase }) {
  const active = phase.status === 'in-progress'
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-semibold',
        active ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
      )}
    >
      <span aria-hidden="true" className="relative flex size-2">
        {active ? (
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-white/80" />
        ) : null}
        <span className={cn('relative size-2 rounded-full', active ? 'bg-white' : 'bg-current')} />
      </span>
      <span className="sr-only">Status: </span>
      {phase.statusLabel}
    </p>
  )
}

function PhaseCard({ phase }: { phase: RoadmapPhase }) {
  const active = phase.status === 'in-progress'
  const ItemIcon = active ? CircleDot : Circle
  return (
    <GlassCard
      variant={active ? 'tint' : 'default'}
      className={cn('flex h-full flex-col', active && 'ring-2 ring-primary/40')}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
          {phase.label}
        </p>
        <PhaseStatus phase={phase} />
      </div>
      <h4 className="mt-4 text-lg font-semibold tracking-tight text-foreground">{phase.title}</h4>
      <ul className="mt-4 flex flex-col gap-3">
        {phase.items.map((item) => (
          <li
            key={item.title}
            className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-muted-foreground"
          >
            <ItemIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-600" />
            <span className="min-w-0">
              <span className="font-medium text-foreground">{item.title}</span>
              {item.detail ? `: ${item.detail}` : null}
            </span>
          </li>
        ))}
      </ul>
    </GlassCard>
  )
}

interface RoadmapPhasesProps {
  content: RoadmapContent
}

/** Three undated phases from the PRD scope (§5); status is shown in text, not colour alone. */
export function RoadmapPhases({ content }: RoadmapPhasesProps) {
  return (
    <div>
      <Reveal>
        <h3 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">
          {content.title}
        </h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
          {content.description}
        </p>
      </Reveal>
      <ol aria-label={content.title} className="mt-6 grid gap-5 lg:grid-cols-3">
        {content.phases.map((phase, index) => (
          <Reveal as="li" key={phase.id} delay={index * 80}>
            <PhaseCard phase={phase} />
          </Reveal>
        ))}
      </ol>
    </div>
  )
}
