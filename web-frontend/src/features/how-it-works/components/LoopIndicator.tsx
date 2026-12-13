import type { CSSProperties } from 'react'

import { ArrowUp, RefreshCw } from 'lucide-react'

import { Reveal } from '@/components/shared/Reveal'

import type { HowItWorksContent } from '../types'

interface LoopIndicatorProps {
  loop: HowItWorksContent['loop']
  stepCount: number
  /** Reveal delay (ms), so the loop appears after the last step. */
  delay: number
}

/**
 * Shows that the cycle returns to `loop.returnToStep` after the last step.
 * Mobile: a dashed marker that continues the vertical rail. Desktop: a dashed bracket under the
 * timeline that draws from the last step back to the return step (scaleX from the right).
 */
export function LoopIndicator({ loop, stepCount, delay }: LoopIndicatorProps) {
  const span = stepCount - loop.returnToStep + 1
  const bracketStyle = {
    gridColumn: `${loop.returnToStep} / span ${span}`,
    '--span': span,
  } as CSSProperties

  return (
    <>
      <Reveal
        delay={delay}
        className="mx-auto grid max-w-2xl grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-x-4 lg:hidden"
      >
        <span
          aria-hidden="true"
          className="flex size-11 items-center justify-center rounded-full border-2 border-dashed border-brand-300 bg-card/80 text-brand-700"
        >
          <RefreshCw className="size-[1.125rem]" />
        </span>
        <p className="flex min-w-0 flex-col">
          <span className="font-semibold text-foreground">{loop.title}</span>
          <span className="text-sm text-muted-foreground">{loop.label}</span>
        </p>
      </Reveal>

      <Reveal
        delay={delay}
        className="mt-4 mb-6 hidden lg:grid lg:grid-cols-[repeat(var(--steps),minmax(0,1fr))] lg:gap-4"
      >
        {/* Inset by half a column on each side so the bracket runs centre-to-centre. */}
        <div
          style={bracketStyle}
          className="relative mx-[calc((100%_-_(var(--span)_-_1)_*_1rem)_/_(2_*_var(--span)))] h-12"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 origin-right rounded-b-3xl border-2 border-t-0 border-dashed border-brand-300 transition-transform [transition-delay:calc(var(--reveal-delay,0ms)_+_250ms)] duration-700 ease-[var(--ease-out-soft)] [.js-reveal_&]:scale-x-0 [.js-reveal_[data-revealed]_&]:scale-x-100"
          />
          <ArrowUp
            aria-hidden="true"
            strokeWidth={2.5}
            className="absolute -top-2 left-px size-4 -translate-x-1/2 text-brand-500"
          />
          <p className="absolute bottom-0 left-1/2 inline-flex -translate-x-1/2 translate-y-1/2 items-center gap-2 rounded-full bg-card px-4 py-1.5 text-sm font-medium whitespace-nowrap text-brand-800 shadow-[0_6px_18px_-10px_oklch(0.25_0.03_256/0.3)] ring-1 ring-brand-100">
            <RefreshCw aria-hidden="true" className="size-4" />
            {loop.label}
            <span className="sr-only">, then {loop.title.toLowerCase()}</span>
          </p>
        </div>
      </Reveal>
    </>
  )
}
