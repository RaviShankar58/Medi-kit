/** A fingertip ripple at the centre of its (relative) parent: where the demo "taps". */
export function TapPulse() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 z-10 size-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-950/20 ring-2 ring-white/80 motion-safe:animate-tap"
    />
  )
}
