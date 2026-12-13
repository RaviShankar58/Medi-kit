import { Info } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'
import { SourceNote } from '@/components/shared/SourceNote'

import type { RegulationContent } from '../types'
import { RegulationTimeline } from './RegulationTimeline'

/** The OSH Code shift: what changed, when, and what the Central Rules require. Sourced. */
export function RegulationPanel({ content }: { content: RegulationContent }) {
  return (
    <GlassCard variant="dark" className="md:p-10">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide text-brand-200 uppercase">
            {content.eyebrow}
          </p>
          <h3 className="mt-3 text-xl font-semibold tracking-tight text-white md:text-2xl">
            {content.title}
          </h3>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/80">{content.summary}</p>
          <RegulationTimeline
            label={content.timelineLabel}
            milestones={content.milestones}
            className="mt-8"
          />
        </div>

        <div className="min-w-0">
          <p className="text-[0.9375rem] font-semibold text-white">{content.requirementsIntro}</p>
          <ul className="mt-4 flex flex-col gap-3">
            {content.requirements.map((requirement) => (
              <li
                key={requirement.id}
                className="flex items-start gap-3.5 rounded-2xl bg-white/6 p-4 ring-1 ring-white/10"
              >
                <IconTile icon={requirement.icon} tone="inverted" size="sm" />
                <span className="self-center text-[0.9375rem] leading-relaxed text-white/90">
                  {requirement.text}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex gap-2.5 text-sm leading-relaxed text-white/75">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-300" />
            {content.dutyNote}
          </p>
        </div>
      </div>

      <SourceNote
        sources={content.sources}
        tone="inverted"
        className="mt-8 border-t border-white/10 pt-5"
      />
    </GlassCard>
  )
}
