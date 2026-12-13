import { ShieldCheck } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { cn } from '@/lib/utils'

import { drawOnReveal } from '../constants'
import type { PartnerOffer } from '../types'
import { AudienceActions } from './AudienceActions'
import { AudienceHeader } from './AudienceHeader'

const subheading = 'text-sm font-semibold tracking-wide text-foreground uppercase'

interface PartnerPanelProps {
  offer: PartnerOffer
}

/** Licensed partners (PRD FR-LP1–LP6): roles, pilot, safeguards and next steps. No money figures. */
export function PartnerPanel({ offer }: PartnerPanelProps) {
  const [partnerRole, firstAidRole] = offer.roles
  const lastStep = offer.nextSteps.items.length - 1

  return (
    <GlassCard variant="strong" className="p-6 sm:p-8 lg:p-10">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col gap-8">
          <AudienceHeader offer={offer} />

          <div>
            <h4 className={subheading}>{offer.rolesTitle}</h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-brand-50/80 p-4 ring-1 ring-brand-200/80">
                <p className="text-xs font-semibold tracking-wide text-brand-800 uppercase">
                  {partnerRole.who}
                </p>
                <ul className="mt-2 flex flex-col gap-1.5 text-[0.9375rem] leading-relaxed text-foreground">
                  {partnerRole.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-border/80">
                <p className="text-xs font-semibold tracking-wide text-brand-800 uppercase">
                  {firstAidRole.who}
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {firstAidRole.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-secondary px-2.5 py-1 text-[0.8125rem] font-medium text-secondary-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div>
            <h4 className={subheading}>{offer.pilot.title}</h4>
            <ol className="mt-3 grid gap-3 sm:grid-cols-2">
              {offer.pilot.phases.map((phase, index) => (
                <li
                  key={phase.name}
                  className="relative overflow-hidden rounded-2xl bg-white/70 p-4 pb-5 ring-1 ring-border/80"
                >
                  <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
                    {phase.name}
                  </p>
                  <p className="mt-1 text-[0.9375rem] font-medium text-foreground">
                    {phase.detail}
                  </p>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 bottom-0 h-1.5 origin-left',
                      drawOnReveal,
                      index === 0
                        ? 'bg-linear-to-r from-brand-400 to-brand-600'
                        : 'bg-brand-200 delay-[900ms]',
                    )}
                  />
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-muted-foreground">{offer.pilot.note}</p>
          </div>

          <div>
            <h4 className={subheading}>{offer.safeguards.title}</h4>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {offer.safeguards.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-foreground"
                >
                  <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-border/80 pt-8">
        <h4 className={subheading}>{offer.nextSteps.title}</h4>
        <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {offer.nextSteps.items.map((step, index) => (
            <li key={step} className="relative flex items-start gap-3 lg:flex-col">
              <span
                aria-hidden="true"
                className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-[0_6px_16px_-6px_var(--color-brand-700)]"
              >
                {index + 1}
              </span>
              <span className="pt-1.5 text-[0.9375rem] font-medium text-foreground lg:pt-0">
                {step}
              </span>
              {index < lastStep ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-[1.0625rem] -right-4 left-11 hidden h-0.5 origin-left rounded-full bg-brand-200 lg:block',
                    drawOnReveal,
                  )}
                />
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      <AudienceActions contact={offer.contact} className="mt-8" />
    </GlassCard>
  )
}
