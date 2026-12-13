import { MessageCircle } from 'lucide-react'

import { siteConfig } from '@/config/site'

import { QR_SIZE, qrPatternModules } from '../utils'

/** Computed once: the pattern is deterministic, so server and client markup match. */
const MODULES = qrPatternModules()
const FINDER_ORIGINS = [
  [0, 0],
  [QR_SIZE - 7, 0],
  [0, QR_SIZE - 7],
] as const
const CENTRE = (QR_SIZE - 5) / 2

/** Small white cross on green: the first-aid sign (never a red cross). */
function FirstAidMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className={className}>
      <rect width="12" height="12" rx="3" className="fill-primary" />
      <path d="M5 2.5h2v2.5h2.5v2H7v2.5H5V7H2.5V5H5z" className="fill-white" />
    </svg>
  )
}

interface QrStickerMockupProps {
  caption: string
}

/**
 * Illustrative QR sticker. The grid is a stylised, non-scannable pattern: no real QR code is
 * rendered. The sticker is decorative; the visible caption marks it as illustrative.
 */
export function QrStickerMockup({ caption }: QrStickerMockupProps) {
  return (
    <figure className="flex shrink-0 flex-col items-center gap-3">
      <div
        aria-hidden="true"
        className="w-40 -rotate-3 rounded-2xl bg-white p-3 text-brand-950 shadow-2xl ring-1 shadow-black/40 ring-black/5 transition-transform duration-300 ease-[var(--ease-out-soft)] hover:rotate-0"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[0.6875rem] font-semibold tracking-tight">
            <FirstAidMark className="size-3.5" />
            {siteConfig.name}
          </span>
          <span className="rounded-full bg-brand-50 px-1.5 py-0.5 text-[0.5625rem] font-semibold tracking-wider text-brand-700 uppercase">
            Smart Kit
          </span>
        </div>

        <svg viewBox={`-1 -1 ${QR_SIZE + 2} ${QR_SIZE + 2}`} className="mt-2.5 w-full">
          {FINDER_ORIGINS.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <rect
                x={x + 0.5}
                y={y + 0.5}
                width={6}
                height={6}
                rx={1.8}
                fill="none"
                strokeWidth={1}
                className="stroke-brand-950"
              />
              <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.9} className="fill-brand-950" />
            </g>
          ))}
          {MODULES.map(([x, y]) => (
            <rect
              key={`${x}-${y}`}
              x={x + 0.08}
              y={y + 0.08}
              width={0.84}
              height={0.84}
              rx={0.28}
              className="fill-brand-950"
            />
          ))}
          <rect
            x={CENTRE - 0.25}
            y={CENTRE - 0.25}
            width={5.5}
            height={5.5}
            rx={1.4}
            className="fill-white"
          />
          <rect x={CENTRE} y={CENTRE} width={5} height={5} rx={1.2} className="fill-primary" />
          <path
            d={`M${CENTRE + 2} ${CENTRE + 1}h1v1h1v1h-1v1h-1v-1h-1v-1h1z`}
            className="fill-white"
          />
        </svg>

        <p className="mt-2.5 flex items-center justify-center gap-1 text-[0.625rem] font-medium">
          <MessageCircle className="size-3 text-primary" />
          Scan for contents &amp; refills
        </p>
      </div>
      <figcaption className="text-xs text-white/70">
        <span className="sr-only">QR sticker mockup. </span>
        {caption}
      </figcaption>
    </figure>
  )
}
