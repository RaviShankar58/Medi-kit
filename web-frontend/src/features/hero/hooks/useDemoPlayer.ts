import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

import {
  beatDuration,
  demoStateAt,
  flattenFlow,
  type DemoScreenState,
  type FlatFlow,
} from '../timeline'
import type { DemoFlow } from '../types'

function subscribeVisibility(onChange: () => void): () => void {
  document.addEventListener('visibilitychange', onChange)
  return () => document.removeEventListener('visibilitychange', onChange)
}

function usePageVisible(): boolean {
  return useSyncExternalStore(
    subscribeVisibility,
    () => document.visibilityState === 'visible',
    () => true,
  )
}

/** Whether the element is on screen. Assumes it is until the observer says otherwise. */
function useInView(): [boolean, (element: HTMLElement | null) => void] {
  const [inView, setInView] = useState(true)
  const ref = useCallback((element: HTMLElement | null) => {
    if (!element || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setInView(entry.isIntersecting)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return [inView, ref]
}

export interface DemoPlayer {
  flowIndex: number
  flat: FlatFlow
  stageIndex: number
  screen: DemoScreenState
  /** Autoplay is on (it still waits while the demo is off screen or the tab is hidden). */
  playing: boolean
  /** Animate typing and other JS-driven motion. */
  animate: boolean
  selectFlow: (index: number) => void
  /** Show the end of a step and pause there. */
  goToStage: (index: number) => void
  togglePlaying: () => void
  /** Attach to the demo's root element so it only plays while visible. */
  rootRef: (element: HTMLElement | null) => void
}

/**
 * Drives the hero demo: one timeout per beat, then on to the next flow. Autoplay starts only
 * after hydration and only without a reduced-motion preference; until then (and in the
 * prerendered HTML) each flow is shown complete. Visitors can pause, switch flows or jump to
 * a step at any time.
 */
export function useDemoPlayer(flows: readonly DemoFlow[]): DemoPlayer {
  const reducedMotion = usePrefersReducedMotion()
  const pageVisible = usePageVisible()
  const [inView, rootRef] = useInView()

  const flatFlows = useMemo(() => flows.map(flattenFlow), [flows])
  const [flowIndex, setFlowIndex] = useState(0)
  /** null: not chosen yet, so the start of the flow when playing, its end when paused. */
  const [beatIndex, setBeatIndex] = useState<number | null>(null)
  /** null: follow the motion preference. */
  const [userPaused, setUserPaused] = useState<boolean | null>(null)

  const flat = flatFlows[flowIndex] ?? flattenFlow({ id: 'empty', label: '', stages: [] })
  const lastBeat = Math.max(flat.beats.length - 1, 0)
  const paused = userPaused ?? reducedMotion
  const index = Math.min(beatIndex ?? (paused ? lastBeat : 0), lastBeat)
  const running = !paused && inView && pageVisible

  useEffect(() => {
    if (!running) return
    const beat = flat.beats[index]
    if (!beat) return
    const timer = window.setTimeout(() => {
      if (index < lastBeat) {
        setBeatIndex(index + 1)
      } else {
        setFlowIndex((flowIndex + 1) % flatFlows.length)
        setBeatIndex(0)
      }
    }, beatDuration(beat))
    return () => window.clearTimeout(timer)
  }, [running, index, lastBeat, flat, flowIndex, flatFlows.length])

  const selectFlow = useCallback((next: number) => {
    setFlowIndex(next)
    setBeatIndex(null)
  }, [])

  const goToStage = useCallback(
    (stage: number) => {
      const end = flat.stageEnds[stage]
      if (end === undefined) return
      setUserPaused(true)
      setBeatIndex(end)
    },
    [flat],
  )

  const togglePlaying = useCallback(() => {
    if (paused) {
      setUserPaused(false)
      // A finished flow starts again from the top.
      if (index >= lastBeat) setBeatIndex(0)
    } else {
      setUserPaused(true)
      setBeatIndex(index)
    }
  }, [paused, index, lastBeat])

  return {
    flowIndex,
    flat,
    stageIndex: flat.stageOfBeat[index] ?? 0,
    screen: demoStateAt(flat.beats, index),
    playing: !paused,
    animate: !reducedMotion,
    selectFlow,
    goToStage,
    togglePlaying,
    rootRef,
  }
}
