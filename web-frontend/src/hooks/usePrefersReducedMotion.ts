import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function canMatch(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
}

function subscribe(onChange: () => void): () => void {
  if (!canMatch()) return () => {}
  const query = window.matchMedia(QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** Without matchMedia, assume reduced motion: the safe, static choice. */
function getSnapshot(): boolean {
  return !canMatch() || window.matchMedia(QUERY).matches
}

/**
 * True when the visitor asks for reduced motion. The prerendered HTML assumes `true`, so it
 * shows the static version; React switches after hydration without a mismatch.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => true)
}
