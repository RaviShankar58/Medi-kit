import { ArrowLeft, ArrowRight } from 'lucide-react'
import {
  Children,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

/** Slack, in px, when deciding whether the row is at its start or end. */
const EDGE_PX = 4
/** A mouse has to move this far before a press becomes a drag (so clicks still work). */
const DRAG_THRESHOLD_PX = 6
/** Mouse drags shorter than this, released slowly, settle back on the nearest card. */
const MIN_TRAVEL_PX = 24
/** Release speed (px/ms) that counts as a swipe, and above which extra cards are skipped. */
const SWIPE_VELOCITY = 0.3
const FLICK_VELOCITY = 0.6

interface DragState {
  pointerId: number
  startX: number
  startScroll: number
  lastX: number
  lastTime: number
  /** Smoothed scroll speed in px/ms; positive moves toward the end of the row. */
  velocity: number
  moved: boolean
}

interface KitCarouselProps {
  /** Accessible name of the carousel. */
  label: string
  children: ReactNode
  /** Width classes for each card's slot. */
  itemClassName?: string
  className?: string
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

function nearestIndex(points: readonly number[], x: number): number {
  let best = 0
  points.forEach((point, index) => {
    if (Math.abs(point - x) < Math.abs((points[best] ?? 0) - x)) best = index
  })
  return best
}

/**
 * One row of cards that scrolls sideways. Touch and trackpad swipes use native scrolling with
 * mandatory snap points, so a gentle swipe lands on the next card and a hard flick carries
 * further. Mouse users can drag the row (with the same feel) or use the arrows.
 *
 * The arrows double as the swipe hint: at the start only the right one shows, as a "Swipe"
 * pill; once the row has moved both show; at the end only the left one does.
 */
export function KitCarousel({ label, children, itemClassName, className }: KitCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null)
  const drag = useRef<DragState | null>(null)
  const suppressClick = useRef(false)
  const reducedMotion = usePrefersReducedMotion()
  // Before measuring (and in the prerendered HTML), assume the row starts at its left edge with
  // more cards to the right, so the swipe hint is there from the first paint.
  const [edges, setEdges] = useState({ start: true, end: false })
  const [dragging, setDragging] = useState(false)

  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const max = track.scrollWidth - track.clientWidth
    const start = track.scrollLeft <= EDGE_PX
    const end = track.scrollLeft >= max - EDGE_PX
    setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }))
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    measure()
    track.addEventListener('scroll', measure, { passive: true })
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(track)
    return () => {
      track.removeEventListener('scroll', measure)
      observer?.disconnect()
    }
  }, [measure])

  /** Scroll offsets at which each card sits flush with the start of the row. */
  const snapPoints = (): number[] => {
    const track = trackRef.current
    if (!track) return []
    const items = Array.from(track.children) as HTMLElement[]
    const first = items[0]?.offsetLeft ?? 0
    const max = track.scrollWidth - track.clientWidth
    return [...new Set(items.map((item) => Math.min(item.offsetLeft - first, max)))]
  }

  const scrollToOffset = (left: number) => {
    trackRef.current?.scrollTo({ left, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  /** Moves exactly one card left or right. */
  const step = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const points = snapPoints()
    const target =
      points[clamp(nearestIndex(points, track.scrollLeft) + direction, 0, points.length - 1)]
    if (target !== undefined) scrollToOffset(target)
  }

  /** Glides to `left` after a mouse drag, then turns snapping back on. */
  const settle = (left: number) => {
    const track = trackRef.current
    if (!track) return
    scrollToOffset(left)
    const startedAt = performance.now()
    const tick = () => {
      if (drag.current?.moved) return // a new drag has taken over
      if (Math.abs(track.scrollLeft - left) < 1.5 || performance.now() - startedAt > 1500) {
        track.style.scrollSnapType = ''
        return
      }
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }

  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    suppressClick.current = false
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const track = trackRef.current
    if (!track) return
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: track.scrollLeft,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocity: 0,
      moved: false,
    }
  }

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const state = drag.current
    const track = trackRef.current
    if (!state || !track || event.pointerId !== state.pointerId) return
    const dx = event.clientX - state.startX
    if (!state.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD_PX) return
      state.moved = true
      track.setPointerCapture(event.pointerId)
      // Snapping would fight the drag; it comes back once the row settles.
      track.style.scrollSnapType = 'none'
      setDragging(true)
    }
    const dt = event.timeStamp - state.lastTime
    if (dt > 0) state.velocity = 0.8 * ((state.lastX - event.clientX) / dt) + 0.2 * state.velocity
    state.lastX = event.clientX
    state.lastTime = event.timeStamp
    track.scrollLeft = state.startScroll - dx
  }

  const endDrag = (event: PointerEvent<HTMLUListElement>) => {
    const state = drag.current
    const track = trackRef.current
    if (!state || event.pointerId !== state.pointerId) return
    drag.current = null
    if (!state.moved || !track) return
    suppressClick.current = true
    setDragging(false)

    // A pointer that stopped before release has no fling left in it.
    const velocity = event.timeStamp - state.lastTime > 80 ? 0 : state.velocity
    const travelled = track.scrollLeft - state.startScroll
    const points = snapPoints()
    const startIndex = nearestIndex(points, state.startScroll)
    let target = nearestIndex(points, track.scrollLeft)
    if (Math.abs(travelled) > MIN_TRAVEL_PX || Math.abs(velocity) > SWIPE_VELOCITY) {
      const direction =
        Math.abs(velocity) > SWIPE_VELOCITY ? Math.sign(velocity) : Math.sign(travelled)
      // One card per ordinary swipe; a harder flick skips more.
      const flick = 1 + Math.floor(Math.max(0, Math.abs(velocity) - FLICK_VELOCITY) * 2.5)
      const cards = Math.max(flick, Math.abs(target - startIndex))
      target = startIndex + direction * cards
    }
    const left = points[clamp(target, 0, points.length - 1)]
    if (left === undefined) track.style.scrollSnapType = ''
    else settle(left)
  }

  const onClickCapture = (event: MouseEvent<HTMLUListElement>) => {
    if (!suppressClick.current) return
    // The press was a drag, not a click on a card's link.
    event.preventDefault()
    event.stopPropagation()
    suppressClick.current = false
  }

  const fade = (on: boolean) => (on ? '2.5rem' : '0px')
  const mask = `linear-gradient(to right, transparent, #000 ${fade(!edges.start)}, #000 calc(100% - ${fade(!edges.end)}), transparent)`

  const arrowClass =
    'absolute top-1/2 z-10 inline-flex h-11 -translate-y-1/2 items-center justify-center gap-2 rounded-full transition-[opacity,visibility,background-color,box-shadow] duration-300 outline-offset-2 [&_svg]:size-5'

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn('relative', className)}
    >
      <ul
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
        style={{ maskImage: mask, WebkitMaskImage: mask } as CSSProperties}
        className={cn(
          'relative -mx-4 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-4 overflow-x-auto overscroll-x-contain px-4 pt-3 pb-8 lg:gap-6 [&::-webkit-scrollbar]:hidden',
          dragging ? 'cursor-grabbing select-none' : 'md:cursor-grab',
        )}
      >
        {Children.map(children, (child) => (
          <li className={cn('flex shrink-0 snap-start', itemClassName)}>{child}</li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => step(-1)}
        aria-label="Previous kit"
        className={cn(
          arrowClass,
          '-left-2 w-11 glass-strong text-foreground hover:bg-white sm:-left-5',
          edges.start && 'invisible opacity-0',
        )}
      >
        <ArrowLeft aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => step(1)}
        aria-label="Next kit"
        className={cn(
          arrowClass,
          '-right-2 sm:-right-5',
          edges.start
            ? 'bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-[0_10px_24px_-10px_var(--color-brand-700)] hover:bg-brand-700'
            : 'w-11 glass-strong text-foreground hover:bg-white',
          edges.end && 'invisible opacity-0',
        )}
      >
        {edges.start ? <span aria-hidden="true">Swipe</span> : null}
        <ArrowRight
          aria-hidden="true"
          className={cn(edges.start && 'motion-safe:animate-nudge-x')}
        />
      </button>
    </div>
  )
}
