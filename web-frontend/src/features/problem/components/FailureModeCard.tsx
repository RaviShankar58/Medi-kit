import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'
import { Reveal } from '@/components/shared/Reveal'
import { cn } from '@/lib/utils'

import type { FailureMode } from '../types'

/** Tinted backdrop and watermark colour used when a card has no photo yet. */
const toneArt = {
  alert: 'from-rose-100 via-rose-50 to-white text-rose-400/35',
  warning: 'from-amber-100 via-amber-50 to-white text-amber-500/35',
} as const

interface FailureModeCardProps {
  mode: FailureMode
  delay: number
}

export function FailureModeCard({ mode, delay }: FailureModeCardProps) {
  const Icon = mode.icon

  return (
    <Reveal as="li" delay={delay} className="h-full">
      <GlassCard className="flex h-full flex-col overflow-hidden p-0 md:p-0">
        <div className="relative aspect-[16/9] overflow-hidden">
          {mode.image ? (
            <img
              src={mode.image.src}
              alt={mode.image.alt}
              width={mode.image.width}
              height={mode.image.height}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          ) : (
            <div aria-hidden="true" className={cn('size-full bg-linear-to-br', toneArt[mode.tone])}>
              <span className="absolute inset-0 bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:14px_14px] opacity-60" />
              <Icon
                strokeWidth={1.25}
                className="absolute -right-4 -bottom-6 size-40 -rotate-12 md:size-44"
              />
            </div>
          )}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white/70 to-transparent"
          />
        </div>

        <div className="relative flex flex-1 flex-col px-6 pb-6 md:px-7 md:pb-7">
          <IconTile
            icon={mode.icon}
            tone={mode.tone}
            size="md"
            className="-mt-6 ring-4 ring-white/90"
          />
          <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground md:text-xl">
            {mode.title}
          </h3>
          <p className="mt-1.5 font-medium text-foreground">{mode.summary}</p>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{mode.body}</p>
        </div>
      </GlassCard>
    </Reveal>
  )
}
