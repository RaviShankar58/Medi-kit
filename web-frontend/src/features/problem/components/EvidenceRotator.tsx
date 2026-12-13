import { Pause, Play } from 'lucide-react'
import { type CSSProperties, type FocusEvent, useState } from 'react'

import { SourceNote } from '@/components/shared/SourceNote'
import { buttonVariants } from '@/components/ui/button'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

import type { ProblemEvidence } from '../types'

/** How long each statistic stays up before the next one. */
const INTERVAL_MS = 6000

interface EvidenceRotatorProps {
  label: string
  items: readonly ProblemEvidence[]
  className?: string
}

/**
 * Sourced statistics, one at a time. A progress bar under the card fills while each one is up;
 * when it is full the next one slides in. Every statistic keeps its source line.
 *
 * Accessibility: rotation pauses on hover and focus and has a pause button (WCAG 2.2.2); the
 * segment buttons jump to any statistic. Inactive slides are `visibility: hidden`, so assistive
 * tech only meets the current one, and changes are announced only while rotation is stopped.
 * The prerendered HTML and reduced motion show the first statistic, still.
 */
export function EvidenceRotator({ label, items, className }: EvidenceRotatorProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)

  if (items.length === 0) return null

  const rotating = !reducedMotion && items.length > 1
  const running = rotating && !paused && !held
  const advance = () => setActive((index) => (index + 1) % items.length)
  const releaseOnBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false)
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={releaseOnBlur}
      className={cn('relative overflow-hidden rounded-3xl glass p-6 md:px-8 md:py-7', className)}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-6 left-0 w-1 rounded-r-full bg-linear-to-b from-rose-400 to-alert"
      />

      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-semibold tracking-wide text-alert uppercase">{label}</p>
        {items.length > 1 ? (
          <div className="flex items-center gap-2">
            <p
              aria-hidden="true"
              className="text-xs font-medium text-muted-foreground tabular-nums"
            >
              {active + 1} / {items.length}
            </p>
            {rotating ? (
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                aria-label={paused ? 'Play the statistics' : 'Pause the statistics'}
                className={cn(buttonVariants({ variant: 'glass', size: 'icon' }), 'size-8')}
              >
                {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      <div aria-live={running ? 'off' : 'polite'} className="mt-4 grid">
        {items.map((item, index) => (
          <div
            key={item.statement}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${items.length}`}
            className={cn(
              'col-start-1 row-start-1 flex flex-col gap-3 transition-[opacity,translate,visibility] duration-500 ease-out sm:flex-row sm:items-center sm:gap-8',
              index === active ? 'translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0',
            )}
          >
            <p
              aria-hidden="true"
              className="shrink-0 text-5xl font-semibold tracking-tight text-alert tabular-nums sm:min-w-[9rem] md:text-6xl"
            >
              {item.figure}
            </p>
            <div className="min-w-0">
              <p className="text-base leading-relaxed text-foreground md:text-[1.0625rem]">
                {item.statement}
              </p>
              <SourceNote sources={item.sources} className="mt-2" />
            </div>
          </div>
        ))}
      </div>

      {items.length > 1 ? (
        <ul aria-label="Statistics" className="mt-6 flex gap-2">
          {items.map((item, index) => (
            <li key={item.statement} className="flex-1">
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Statistic ${index + 1}: ${item.figure}`}
                aria-current={index === active ? 'true' : undefined}
                className="group flex h-6 w-full items-center"
              >
                <span className="h-1 w-full overflow-hidden rounded-full bg-foreground/10 transition-colors group-hover:bg-foreground/20">
                  <span
                    key={index === active ? `active-${active}` : index}
                    onAnimationEnd={index === active ? advance : undefined}
                    style={{ '--progress-duration': `${INTERVAL_MS}ms` } as CSSProperties}
                    className={cn(
                      'block h-full origin-left rounded-full bg-alert',
                      index > active && 'scale-x-0',
                      index === active && rotating && 'animate-progress-fill',
                      !running && '[animation-play-state:paused]',
                    )}
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
