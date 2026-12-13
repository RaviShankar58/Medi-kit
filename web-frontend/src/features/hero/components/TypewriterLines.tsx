import { useEffect, useRef, useState } from 'react'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

/** Milliseconds per typed character, between lines, on hold once all are typed, and to fade out. */
const TYPE_MS = 30
const LINE_PAUSE_MS = 420
const HOLD_MS = 3800
const FADE_MS = 450

type Phase = 'typing' | 'fading'

interface TypewriterLinesProps {
  lines: readonly string[]
  className?: string
}

/**
 * Types each line out in turn, holds, fades and starts again. Every line keeps its full width
 * reserved (the untyped part is invisible), so nothing below it moves while it types.
 *
 * Accessibility: screen readers get all lines at once from a visually hidden copy; the typed
 * copy is decorative. The prerendered HTML, reduced motion and no-JS all show every line, still.
 * Typing pauses while the block is off screen.
 */
export function TypewriterLines({ lines, className }: TypewriterLinesProps) {
  const reducedMotion = usePrefersReducedMotion()
  const animate = !reducedMotion && lines.length > 0
  const rootRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)
  const [phase, setPhase] = useState<Phase>('typing')
  const [pos, setPos] = useState({ line: 0, char: 0 })

  useEffect(() => {
    const element = rootRef.current
    if (!element || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setInView(entry.isIntersecting)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!animate || !inView) return
    let delay: number
    let next: () => void
    if (phase === 'fading') {
      delay = FADE_MS
      next = () => {
        setPos({ line: 0, char: 0 })
        setPhase('typing')
      }
    } else if (pos.char < (lines[pos.line]?.length ?? 0)) {
      delay = TYPE_MS
      next = () => setPos({ line: pos.line, char: pos.char + 1 })
    } else if (pos.line < lines.length - 1) {
      delay = LINE_PAUSE_MS
      next = () => setPos({ line: pos.line + 1, char: 0 })
    } else {
      delay = HOLD_MS
      next = () => setPhase('fading')
    }
    const id = window.setTimeout(next, delay)
    return () => window.clearTimeout(id)
  }, [animate, inView, phase, pos, lines])

  return (
    <div ref={rootRef} className={cn('max-w-xl text-lead text-muted-foreground', className)}>
      <p className="sr-only">{lines.join(' ')}</p>
      <div
        aria-hidden="true"
        className={cn(
          'flex flex-col gap-1 transition-opacity duration-[450ms]',
          animate && phase === 'fading' && 'opacity-0',
        )}
      >
        {lines.map((line, index) => {
          const typed =
            !animate || index < pos.line ? line.length : index === pos.line ? pos.char : 0
          const showCaret = animate && phase === 'typing' && index === pos.line
          return (
            <p key={line} className="flex gap-3">
              <span
                className={cn(
                  'mt-[0.6em] size-1.5 shrink-0 rounded-full bg-brand-500 transition-opacity duration-200',
                  typed === 0 && 'opacity-0',
                )}
              />
              <span className="min-w-0">
                <span className="text-foreground/80">{line.slice(0, typed)}</span>
                {showCaret ? (
                  <span className="-mr-[3px] ml-px inline-block h-[1.05em] w-0.5 translate-y-[0.15em] rounded-full bg-brand-600 motion-safe:animate-caret" />
                ) : null}
                <span className="invisible">{line.slice(typed)}</span>
              </span>
            </p>
          )
        })}
      </div>
    </div>
  )
}
