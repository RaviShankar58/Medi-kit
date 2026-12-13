import { ArrowRight, Check } from 'lucide-react'

import { Aurora } from '@/components/shared/Aurora'
import { cn } from '@/lib/utils'

import { drawOnReveal } from '../constants'
import type { InvestorOffer } from '../types'
import { AudienceActions } from './AudienceActions'
import { AudienceHeader } from './AudienceHeader'

/** Four visit slots a year; the fourth is outlined because visits are 3–4 a year. */
const visitSlots = [0, 1, 2, 3] as const

interface InvestorPanelProps {
  offer: InvestorOffer
}

/** Investors: the recurring-service model, links to the market and business-model sections. */
export function InvestorPanel({ offer }: InvestorPanelProps) {
  return (
    <div className="relative isolate flex h-full flex-col gap-8 overflow-hidden rounded-3xl bg-linear-to-br from-brand-800 via-brand-900 to-brand-950 p-6 text-white shadow-[0_24px_60px_-24px_var(--color-brand-900)] ring-1 ring-white/10 sm:p-8">
      <Aurora tone="green" className="-top-32 -right-32 size-96 opacity-35" />
      <Aurora tone="teal" className="-bottom-40 -left-24 size-96 opacity-20" />

      <AudienceHeader offer={offer} tone="inverted" />

      <figure className="rounded-2xl bg-white/6 p-4 ring-1 ring-white/12 sm:p-5">
        <div aria-hidden="true" className="flex flex-col gap-3">
          {offer.model.years.map((year, yearIndex) => (
            <div key={year} className="grid grid-cols-[3.25rem_3.75rem_1fr] items-center gap-2">
              <span className="text-xs font-medium text-white/75">{year}</span>
              <span>
                {yearIndex === 0 ? (
                  <span className="inline-flex rounded-full bg-white px-2 py-0.5 text-[0.6875rem] font-semibold text-brand-900">
                    {offer.model.installLabel}
                  </span>
                ) : null}
              </span>
              <span className="relative flex items-center justify-between px-1">
                <span
                  className={cn(
                    'absolute inset-x-1 top-1/2 h-px origin-left -translate-y-1/2 bg-white/25',
                    drawOnReveal,
                  )}
                />
                {visitSlots.map((slot) => (
                  <span
                    key={slot}
                    className={cn(
                      'relative size-3 rounded-full',
                      slot === 3
                        ? 'border border-dashed border-white/70 bg-brand-900'
                        : 'bg-brand-300',
                    )}
                  />
                ))}
              </span>
            </div>
          ))}
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[0.6875rem] text-white/75">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-brand-300" />
              {offer.model.visitLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full border border-dashed border-white/70" />
              {offer.model.optionalVisitLabel}
            </span>
          </div>
        </div>
        <figcaption className="mt-3 text-xs leading-relaxed text-white/75">
          {offer.model.caption}
        </figcaption>
      </figure>

      <ul className="flex flex-col gap-2.5">
        {offer.points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-white/85"
          >
            <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-300" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <ul className="-my-2 flex flex-col">
        {offer.links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="group/link inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-white underline decoration-white/35 underline-offset-4 hover:decoration-white focus-visible:outline-white"
            >
              {link.label}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
              />
            </a>
          </li>
        ))}
      </ul>

      <AudienceActions contact={offer.contact} tone="inverted" className="mt-auto" />
    </div>
  )
}
