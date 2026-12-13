/**
 * One shared IntersectionObserver for scroll-reveal animations.
 * Elements opt in with the `data-reveal` attribute (see <Reveal> / useRevealRef) and get
 * `data-revealed` once they enter the viewport. CSS in globals.css does the animation.
 */

let observer: IntersectionObserver | null = null

function revealsEnabled(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof IntersectionObserver !== 'undefined' &&
    document.documentElement.classList.contains('js-reveal')
  )
}

function getObserver(): IntersectionObserver {
  if (observer) return observer
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-revealed', '')
          io.unobserve(entry.target)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  )
  observer = io
  return io
}

/** Start watching an element. Returns a cleanup function. */
export function observeReveal(element: Element): () => void {
  if (!revealsEnabled()) {
    element.setAttribute('data-revealed', '')
    return () => {}
  }
  const io = getObserver()
  io.observe(element)
  return () => io.unobserve(element)
}

/** Called once the app has hydrated; disables the no-JS failsafe in globals.css. */
export function markRevealReady(): void {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-reveal-ready', '')
  }
}
