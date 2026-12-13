import { QrCode } from 'lucide-react'

import { Aurora } from '@/components/shared/Aurora'
import { IconTile } from '@/components/shared/IconTile'
import { smartQrKit } from '@/data/kits'

import { QrStickerMockup } from './QrStickerMockup'

/**
 * "Smart QR Kit": every kit carries a QR sticker that opens the kit on WhatsApp.
 * A solid dark surface, not `glass-dark`: on the light Kits section dark glass turns mid-grey,
 * which drops the white text below AA contrast.
 */
export function SmartQrCallout() {
  const { title, description, steps, tagline, caption } = smartQrKit

  return (
    <div className="@container relative isolate h-full overflow-hidden rounded-3xl bg-brand-950 p-6 text-white shadow-[0_24px_60px_-24px_var(--color-brand-900)] ring-1 ring-white/10 md:p-7">
      <Aurora tone="green" className="-top-32 -right-24 size-[24rem] opacity-30" />
      <Aurora tone="teal" className="-bottom-40 -left-32 size-[22rem] opacity-20" />

      <div className="flex items-center gap-3">
        <IconTile icon={QrCode} tone="inverted" />
        <h3 className="text-lg font-semibold tracking-tight text-white md:text-xl">{title}</h3>
      </div>
      <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/75">{description}</p>

      <div className="mt-6 flex flex-col items-center gap-6 @sm:flex-row @sm:items-start">
        <QrStickerMockup caption={caption} />
        <ol className="w-full space-y-3 @sm:pt-2">
          {steps.map((step, index) => (
            <li key={step} className="flex items-start gap-3 text-sm leading-snug text-white/85">
              <span
                aria-hidden="true"
                className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-white/12 text-xs font-semibold text-white tabular-nums ring-1 ring-white/20"
              >
                {index + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-6 border-t border-white/12 pt-5 text-sm font-medium text-brand-200">
        {tagline}
      </p>
    </div>
  )
}
