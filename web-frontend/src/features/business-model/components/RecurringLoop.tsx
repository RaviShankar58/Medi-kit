import { Repeat } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { cn } from '@/lib/utils'

import type { LoopStep, RecurringLoopContent } from '../types'

/**
 * Node centres on the ring, as percentages of the square diagram (clockwise from the top).
 * They match the SVG ring: centre 100,100 and radius 76 in a 200×200 viewBox.
 */
const nodePositions = [
  'left-1/2 top-[12%]',
  'left-[88%] top-1/2',
  'left-1/2 top-[88%]',
  'left-[12%] top-1/2',
] as const

/** Clockwise arcs between the four nodes, leaving a gap around each node. */
const ringArcs = [
  'M 122.2 27.3 A 76 76 0 0 1 172.7 77.8',
  'M 172.7 122.2 A 76 76 0 0 1 122.2 172.7',
  'M 77.8 172.7 A 76 76 0 0 1 27.3 122.2',
  'M 27.3 77.8 A 76 76 0 0 1 77.8 27.3',
] as const

/**
 * Decorative ring with numbered nodes; the hub text is real content. The ring turns in and the
 * nodes pop in only when `.js-reveal` is on <html> (JS, full motion), once the card is revealed.
 */
function LoopDiagram({
  steps,
  hubValue,
  hubLabel,
}: Pick<RecurringLoopContent, 'steps' | 'hubValue' | 'hubLabel'>) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[17rem] sm:max-w-[20rem]">
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="absolute inset-0 size-full text-brand-400 transition-[rotate,opacity] duration-1000 ease-[var(--ease-out-soft)] [.js-reveal_&]:-rotate-45 [.js-reveal_&]:opacity-0 [.js-reveal_[data-revealed]_&]:rotate-0 [.js-reveal_[data-revealed]_&]:opacity-100"
      >
        <defs>
          <marker
            id="business-loop-arrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="currentColor" />
          </marker>
        </defs>
        <circle cx="100" cy="100" r="76" fill="none" stroke="currentColor" strokeOpacity="0.18" />
        {ringArcs.map((d) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            markerEnd="url(#business-loop-arrow)"
          />
        ))}
      </svg>

      {steps.map((step, index) => (
        <span
          key={step.id}
          aria-hidden="true"
          style={{ transitionDelay: `${300 + index * 120}ms` }}
          className={cn(
            'absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-[0.9375rem] font-semibold text-primary-foreground tabular-nums shadow-[inset_0_1px_0_0_oklch(1_0_0/0.25),0_8px_20px_-8px_var(--color-brand-700)] transition-transform duration-500 ease-[var(--ease-out-soft)] [.js-reveal_&]:scale-0 [.js-reveal_[data-revealed]_&]:scale-100',
            nodePositions[index % nodePositions.length],
          )}
        >
          {index + 1}
        </span>
      ))}

      <div className="absolute inset-[25%] flex flex-col items-center justify-center rounded-full bg-card/90 p-3 text-center shadow-[0_14px_36px_-14px_oklch(0.4_0.09_162/0.35)] ring-1 ring-brand-100">
        <p className="flex flex-col items-center">
          <span className="font-heading text-4xl leading-none font-semibold tracking-tight text-brand-700 tabular-nums sm:text-5xl">
            {hubValue}
          </span>
          <span className="mt-1.5 max-w-[9rem] text-xs leading-snug text-muted-foreground sm:text-[0.8125rem]">
            {hubLabel}
          </span>
        </p>
      </div>
    </div>
  )
}

function LoopStepItem({ step, index }: { step: LoopStep; index: number }) {
  return (
    <li className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4">
      <span className="flex size-9 items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand-800 tabular-nums ring-1 ring-brand-200">
        <span className="sr-only">Step </span>
        {index + 1}
      </span>
      <div className="min-w-0 pt-1">
        <p className="font-semibold text-foreground">{step.title}</p>
        <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">
          {step.description}
        </p>
      </div>
    </li>
  )
}

interface RecurringLoopProps {
  content: RecurringLoopContent
}

/** The install → refill → pay-per-use → report cycle, as a ring diagram and a numbered list. */
export function RecurringLoop({ content }: RecurringLoopProps) {
  const { title, description, hubValue, hubLabel, steps, repeatNote } = content
  return (
    <GlassCard
      variant="strong"
      className="grid gap-8 md:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-x-14"
    >
      <div className="lg:col-start-2">
        <h3 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">{title}</h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{description}</p>
      </div>

      <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <LoopDiagram steps={steps} hubValue={hubValue} hubLabel={hubLabel} />
      </div>

      <div className="lg:col-start-2">
        <ol aria-label={title} className="flex flex-col gap-5">
          {steps.map((step, index) => (
            <LoopStepItem key={step.id} step={step} index={index} />
          ))}
        </ol>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground">
          <Repeat aria-hidden="true" className="size-4 shrink-0" />
          {repeatNote}
        </p>
      </div>
    </GlassCard>
  )
}
