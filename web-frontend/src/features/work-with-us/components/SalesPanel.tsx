import { Check, Info } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { cn } from '@/lib/utils'

import { drawOnReveal } from '../constants'
import type { SalesOffer } from '../types'
import { AudienceActions } from './AudienceActions'
import { AudienceHeader } from './AudienceHeader'

const subheading = 'text-sm font-semibold tracking-wide text-foreground uppercase'

interface SalesPanelProps {
  offer: SalesOffer
}

/** Sales team (PRD FR-A1–A7): two tracks, benefits and the first three weeks. No earnings figures. */
export function SalesPanel({ offer }: SalesPanelProps) {
  const lastStep = offer.timeline.steps.length - 1

  return (
    <GlassCard className="flex h-full flex-col gap-8 p-6 sm:p-8">
      <AudienceHeader offer={offer} />

      <div>
        <h4 className={subheading}>{offer.tracksTitle}</h4>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {offer.tracks.map((track) => (
            <li key={track.name} className="rounded-2xl bg-white/70 p-4 ring-1 ring-border/80">
              <p className="font-semibold text-foreground">{track.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{track.detail}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className={subheading}>{offer.benefits.title}</h4>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {offer.benefits.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-foreground"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"
              >
                <Check className="size-3.5" strokeWidth={2.5} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className={subheading}>{offer.timeline.title}</h4>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3 sm:gap-3">
          {offer.timeline.steps.map((step, index) => (
            <li key={step.when} className="relative flex items-start gap-3 sm:flex-col sm:gap-2.5">
              <span
                aria-hidden="true"
                className="relative z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white ring-2 ring-brand-500 sm:mt-0"
              >
                <span className="size-2 rounded-full bg-brand-500" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
                  {step.when}
                </p>
                <p className="text-[0.9375rem] font-medium text-foreground">{step.what}</p>
              </div>
              {index < lastStep ? (
                <>
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -bottom-4 left-[0.6875rem] w-0.5 rounded-full bg-brand-200 sm:hidden"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute top-[0.6875rem] -right-3 left-8 hidden h-0.5 origin-left rounded-full bg-brand-200 sm:block',
                      drawOnReveal,
                    )}
                  />
                </>
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      <p className="flex items-start gap-2.5 rounded-2xl bg-secondary/70 p-3.5 text-sm leading-relaxed text-secondary-foreground">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        {offer.earningsNote}
      </p>

      <AudienceActions contact={offer.contact} className="mt-auto" />
    </GlassCard>
  )
}
