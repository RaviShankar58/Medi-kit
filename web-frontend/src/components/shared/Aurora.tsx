import { cn } from '@/lib/utils'

type AuroraTone = 'green' | 'teal' | 'coral' | 'amber'

const toneColor: Record<AuroraTone, string> = {
  green: 'oklch(0.86 0.1 162 / 0.55)',
  teal: 'oklch(0.88 0.07 205 / 0.5)',
  coral: 'oklch(0.88 0.08 25 / 0.35)',
  amber: 'oklch(0.92 0.09 85 / 0.4)',
}

interface AuroraProps {
  tone?: AuroraTone
  /** Position/size utilities, e.g. "-top-24 left-1/2 size-[40rem]". */
  className?: string
}

/**
 * Soft decorative colour light behind glass surfaces. A static radial gradient: no blur filter,
 * no animation, so it costs nothing at runtime. Parent must be `relative` (Section is).
 */
export function Aurora({ tone = 'green', className }: AuroraProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute -z-10 rounded-full', className)}
      style={{ background: `radial-gradient(closest-side, ${toneColor[tone]}, transparent)` }}
    />
  )
}
