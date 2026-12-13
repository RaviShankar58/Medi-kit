import { ArrowRight, Check, Info, Scale } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'
import { SourceNote } from '@/components/shared/SourceNote'
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon'
import { buttonVariants } from '@/components/ui/button'
import { sectionIds } from '@/config/site'
import { kitTiers } from '@/data/kits'
import { whatsappHref } from '@/lib/contact'
import { cn } from '@/lib/utils'

import type { IndustrySegment } from '../types'

interface IndustryPanelProps {
  segment: IndustrySegment
}

const subheading = 'text-sm font-semibold tracking-tight text-foreground'

/** The shared panel template used by every industry tab. */
export function IndustryPanel({ segment }: IndustryPanelProps) {
  const kit = kitTiers.find((tier) => tier.id === segment.recommendedKit)

  return (
    <GlassCard variant="strong" className="p-5 sm:p-7 lg:p-9">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-7">
          <div className="flex items-center gap-3.5">
            <IconTile icon={segment.icon} size="lg" />
            <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{segment.label}</h3>
          </div>

          <div className="mt-6 rounded-2xl bg-brand-50/80 p-4 ring-1 ring-brand-100 sm:p-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h4 className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-brand-700 uppercase">
                <Scale aria-hidden="true" className="size-4" />
                What applies
              </h4>
              <p className="rounded-full bg-white px-3 py-1 text-xs font-medium text-foreground ring-1 ring-foreground/10">
                {segment.status}
              </p>
            </div>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-foreground/85">
              {segment.whatApplies}
            </p>
            {segment.keyPoints ? (
              <>
                <p className="mt-4 text-sm leading-relaxed font-medium text-foreground">
                  {segment.keyPoints.intro}
                </p>
                <ul className="mt-2.5 space-y-2">
                  {segment.keyPoints.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-snug text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-500"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            <SourceNote sources={segment.sources} className="mt-4" />
          </div>

          <h4 className={cn(subheading, 'mt-6')}>Who is responsible</h4>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {segment.whoIsResponsible}
          </p>
          {segment.dutyNote ? (
            <p className="mt-4 flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{segment.dutyNote}</span>
            </p>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-col gap-7 lg:col-span-5">
          <div>
            <h4 className={subheading}>Typical risks</h4>
            <ul className="mt-3 space-y-2.5">
              {segment.typicalRisks.map((risk) => (
                <li
                  key={risk}
                  className="flex gap-2.5 text-[0.9375rem] leading-snug text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/35"
                  />
                  {risk}
                </li>
              ))}
            </ul>
          </div>

          {kit ? (
            <div>
              <h4 className={subheading}>Recommended kit</h4>
              <a
                href={`#${sectionIds.kits}`}
                className="group/kit mt-2.5 inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-full bg-secondary py-1.5 pr-4 pl-1.5 text-sm font-medium text-secondary-foreground ring-1 ring-brand-200 hover:bg-brand-100"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm"
                >
                  <kit.icon className="size-4" />
                </span>
                <span className="min-w-0">{kit.name}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 shrink-0 transition-transform duration-200 group-hover/kit:translate-x-0.5"
                />
              </a>
            </div>
          ) : null}

          <div>
            <h4 className={subheading}>How we help</h4>
            <ul className="mt-3 space-y-2.5">
              {segment.howWeHelp.map((help) => (
                <li
                  key={help}
                  className="flex gap-2.5 text-[0.9375rem] leading-snug text-foreground/85"
                >
                  <Check
                    aria-hidden="true"
                    strokeWidth={2.5}
                    className="mt-0.5 size-4 shrink-0 text-primary"
                  />
                  {help}
                </li>
              ))}
            </ul>
          </div>

          <a
            href={whatsappHref('quote')}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: 'lg' }),
              'mt-auto h-auto min-h-11 w-full py-2.5 text-center whitespace-normal sm:w-fit',
            )}
          >
            <WhatsAppIcon className="size-[1.125rem]" />
            Get a quote for your {segment.ctaNoun}
            <span className="sr-only"> (opens WhatsApp in a new tab)</span>
            <ArrowRight
              aria-hidden="true"
              className="transition-transform duration-200 group-hover/button:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </GlassCard>
  )
}
