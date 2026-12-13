import { useCallback } from 'react'

import { observeReveal } from '@/lib/reveal'

/**
 * Callback ref that registers an element for scroll reveal.
 * Usage: `<div ref={useRevealRef()} data-reveal>`. Prefer the <Reveal> component.
 */
export function useRevealRef() {
  return useCallback((element: HTMLElement | null) => {
    if (!element) return
    return observeReveal(element)
  }, [])
}
