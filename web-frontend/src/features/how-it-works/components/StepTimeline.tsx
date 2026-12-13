import { GlassCard } from '@/components/shared/GlassCard'
import { Reveal } from '@/components/shared/Reveal'
import { cn } from '@/lib/utils'

import { STEP_STAGGER_MS } from '../motion'
import type { HowItWorksStep } from '../types'

/**
 * The connector "draws" in with a scale transition. It is only collapsed when `.js-reveal` is on
 * <html> (JS + IntersectionObserver + full motion), and grows once the step's <Reveal> gets
 * `data-revealed`, so without JS or with reduced motion the line is simply shown.
 */
const connectorFill =
  'block size-full rounded-full from-brand-400 to-brand-600 transition-transform duration-700 ease-[var(--ease-out-soft)] [transition-delay:calc(var(--reveal-delay,0ms)_+_420ms)]'

function StepCard({ step }: { step: HowItWorksStep }) {
  const Icon = step.icon
  return (
    <GlassCard className="grid grid-cols-[auto_minmax(0,1fr)] content-start items-center gap-x-3 p-5 lg:flex-1 lg:p-4 xl:p-5">
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 flex size-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100"
      >
        <Icon className="size-[1.125rem]" strokeWidth={2} />
      </span>
      <h3 className="col-span-2 row-start-2 mt-4 text-lg font-semibold tracking-tight text-foreground lg:text-base xl:text-lg">
        {step.title}
      </h3>
      <p className="col-span-2 row-start-3 mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground lg:text-sm xl:text-[0.9375rem]">
        {step.body}
      </p>
      {/* Visually in the top row; last in the DOM so the heading is read first. */}
      <p className="col-start-2 row-start-1 justify-self-end rounded-full bg-white/70 px-2.5 py-0.5 text-[0.6875rem] font-semibold whitespace-nowrap text-brand-800 ring-1 ring-brand-100">
        <span className="sr-only">How often: </span>
        {step.cadence}
      </p>
    </GlassCard>
  )
}

interface StepItemProps {
  step: HowItWorksStep
  index: number
  isLast: boolean
}

function StepItem({ step, index, isLast }: StepItemProps) {
  return (
    <Reveal
      as="li"
      delay={index * STEP_STAGGER_MS}
      className="relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 pb-6 lg:flex lg:flex-col lg:gap-5 lg:pb-0"
    >
      <span className="relative z-10 flex size-11 items-center justify-center rounded-full bg-primary text-[0.9375rem] font-semibold text-primary-foreground tabular-nums shadow-[inset_0_1px_0_0_oklch(1_0_0/0.25),0_8px_20px_-8px_var(--color-brand-700)]">
        <span className="sr-only">Step </span>
        {index + 1}
      </span>

      {/* Mobile: vertical rail down to the next step (dashed into the loop marker after the last). */}
      {isLast ? (
        <span
          aria-hidden="true"
          className="absolute top-13 bottom-2 left-[1.375rem] w-0 -translate-x-1/2 border-l-2 border-dashed border-brand-300 lg:hidden"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute top-13 bottom-2 left-[1.375rem] w-0.5 -translate-x-1/2 overflow-hidden rounded-full bg-brand-200/70 lg:hidden"
        >
          <span
            className={cn(
              connectorFill,
              'origin-top bg-linear-to-b [.js-reveal_&]:scale-y-0 [.js-reveal_[data-revealed]_&]:scale-y-100',
            )}
          />
        </span>
      )}

      {/* Desktop: horizontal line across to the next step's number. */}
      {isLast ? null : (
        <span
          aria-hidden="true"
          className="absolute top-[1.3125rem] -right-2 left-[3.25rem] hidden h-0.5 overflow-hidden rounded-full bg-brand-200/70 lg:block"
        >
          <span
            className={cn(
              connectorFill,
              'origin-left bg-linear-to-r [.js-reveal_&]:scale-x-0 [.js-reveal_[data-revealed]_&]:scale-x-100',
            )}
          />
        </span>
      )}

      <StepCard step={step} />
    </Reveal>
  )
}

interface StepTimelineProps {
  label: string
  steps: readonly HowItWorksStep[]
}

/**
 * Vertical timeline on mobile, a horizontal row of `--steps` columns from `lg`.
 * The parent sets the `--steps` custom property.
 */
export function StepTimeline({ label, steps }: StepTimelineProps) {
  return (
    <ol
      aria-label={label}
      className="mx-auto max-w-2xl lg:grid lg:max-w-none lg:grid-cols-[repeat(var(--steps),minmax(0,1fr))] lg:gap-4"
    >
      {steps.map((step, index) => (
        <StepItem key={step.id} step={step} index={index} isLast={index === steps.length - 1} />
      ))}
    </ol>
  )
}
