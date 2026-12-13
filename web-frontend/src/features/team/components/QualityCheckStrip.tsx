import { Check, ChevronRight, ClipboardCheck } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'

import type { QualityCheck } from '../types'

interface QualityCheckStripProps {
  quality: QualityCheck
}

/** The pre-dispatch check, shown as a tinted glass strip with the three steps in order. */
export function QualityCheckStrip({ quality }: QualityCheckStripProps) {
  return (
    <GlassCard
      variant="tint"
      className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="flex min-w-0 items-start gap-4">
        <IconTile icon={ClipboardCheck} />
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-foreground">{quality.title}</h3>
          <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {quality.description}
          </p>
        </div>
      </div>
      <ol
        aria-label="Our check before dispatch"
        className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0 lg:flex-nowrap"
      >
        {quality.steps.map((step, index) => (
          <li key={step} className="flex items-center gap-2">
            {index > 0 ? (
              <ChevronRight
                aria-hidden="true"
                className="hidden size-4 shrink-0 text-brand-600 sm:block"
              />
            ) : null}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-sm font-medium text-foreground ring-1 ring-brand-200 sm:whitespace-nowrap">
              <Check aria-hidden="true" className="size-3.5 shrink-0 text-primary" />
              {step}
            </span>
          </li>
        ))}
      </ol>
    </GlassCard>
  )
}
