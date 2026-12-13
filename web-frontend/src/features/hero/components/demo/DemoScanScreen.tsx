import { ChevronRight, Zap } from 'lucide-react'

import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon'
import { QR_SIZE, qrPatternModules } from '@/features/kits/utils'
import { cn } from '@/lib/utils'

import { TapPulse } from './TapPulse'

/** Computed once: the pattern is deterministic, so server and client markup match. */
const MODULES = qrPatternModules()
const FINDERS = [
  [0, 0],
  [QR_SIZE - 7, 0],
  [0, QR_SIZE - 7],
] as const

/** Stylised, non-scannable QR pattern (see `qrPatternModules`). */
function QrPattern() {
  return (
    <svg viewBox={`-1 -1 ${QR_SIZE + 2} ${QR_SIZE + 2}`} className="w-full">
      {FINDERS.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect
            x={x + 0.5}
            y={y + 0.5}
            width={6}
            height={6}
            rx={1.6}
            fill="none"
            strokeWidth={1}
            className="stroke-brand-950"
          />
          <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.8} className="fill-brand-950" />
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
    </svg>
  )
}

const corner = 'absolute size-5 border-[3px] transition-colors duration-300'

interface DemoScanScreenProps {
  codeFound: boolean
  bannerTapped: boolean
  contactName: string
}

/** The phone camera pointed at the QR sticker on a wall-mounted kit. */
export function DemoScanScreen({ codeFound, bannerTapped, contactName }: DemoScanScreenProps) {
  const frame = codeFound ? 'border-amber-300' : 'border-white/90'

  return (
    <div className="relative flex h-full flex-col items-center overflow-hidden bg-[radial-gradient(120%_80%_at_50%_40%,oklch(0.42_0.03_80),oklch(0.2_0.02_80))] text-white">
      <div className="flex w-full items-center justify-between px-4 pt-11 text-white/85">
        <Zap className="size-4" />
        <span className="rounded-full bg-black/35 px-2.5 py-1 text-[0.6875rem] font-medium">
          Point at the kit’s QR
        </span>
        <span className="size-4" />
      </div>

      {/* The kit on the wall, with its QR sticker. */}
      <div className="relative mt-8 w-[13.5rem] rounded-[1.25rem] bg-linear-to-b from-brand-500 to-brand-700 p-3 shadow-[0_24px_40px_-16px_oklch(0_0_0/0.6)]">
        <span className="absolute -top-2 left-1/2 h-2.5 w-14 -translate-x-1/2 rounded-t-lg bg-brand-800" />
        <svg viewBox="0 0 32 32" className="size-7">
          <rect width="32" height="32" rx="8" className="fill-white/15" />
          <path d="M13 7.5h6v5.5h5.5v6H19v5.5h-6V19H7.5v-6H13z" className="fill-white" />
        </svg>

        <div className="relative mx-auto mt-1 mb-2 w-[7.5rem]">
          <div className="rounded-xl bg-white p-2 text-brand-950">
            <QrPattern />
            <span className="mt-1 block text-center text-[0.5625rem] font-semibold tracking-wide uppercase">
              {contactName}
            </span>
          </div>

          {/* Viewfinder */}
          <span className="absolute -inset-2.5">
            <span
              className={cn(corner, frame, 'top-0 left-0 rounded-tl-lg border-r-0 border-b-0')}
            />
            <span
              className={cn(corner, frame, 'top-0 right-0 rounded-tr-lg border-b-0 border-l-0')}
            />
            <span
              className={cn(corner, frame, 'bottom-0 left-0 rounded-bl-lg border-t-0 border-r-0')}
            />
            <span
              className={cn(corner, frame, 'right-0 bottom-0 rounded-br-lg border-t-0 border-l-0')}
            />
            {codeFound ? null : (
              <span className="absolute inset-x-2 top-1 h-0.5 rounded-full bg-brand-300 shadow-[0_0_12px_2px_var(--color-brand-300)] motion-safe:animate-scan-line" />
            )}
          </span>
        </div>
      </div>

      {codeFound ? (
        <div
          className={cn(
            'relative mt-auto mb-24 flex w-[85%] items-center gap-2.5 rounded-2xl bg-white/90 px-3 py-2.5 text-foreground shadow-lg transition-transform duration-150 motion-safe:animate-chat-pop',
            bannerTapped && 'scale-95',
          )}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white">
            <WhatsAppIcon className="size-[1.125rem]" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[0.8125rem] leading-tight font-semibold">
              Open in WhatsApp
            </span>
            <span className="block truncate text-[0.6875rem] text-muted-foreground">
              Chat with {contactName}
            </span>
          </span>
          <ChevronRight className="size-4 text-muted-foreground" />
          {bannerTapped ? <TapPulse /> : null}
        </div>
      ) : null}

      {/* Shutter */}
      <span className="absolute bottom-5 left-1/2 size-12 -translate-x-1/2 rounded-full border-4 border-white/85">
        <span className="absolute inset-1 rounded-full bg-white/85" />
      </span>
    </div>
  )
}
