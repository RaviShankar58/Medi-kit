import { Mail, MessageCircle } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'
import { buttonVariants } from '@/components/ui/button'
import { mailtoHref, whatsappHref } from '@/lib/contact'
import { cn } from '@/lib/utils'

import type { FaqNudge } from '../types'

interface FaqContactNudgeProps {
  nudge: FaqNudge
}

export function FaqContactNudge({ nudge }: FaqContactNudgeProps) {
  return (
    <GlassCard variant="tint" className="flex flex-col gap-5">
      <div className="flex items-start gap-4">
        <IconTile icon={MessageCircle} />
        <div>
          <p className="text-lg font-semibold tracking-tight text-foreground">{nudge.title}</p>
          <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {nudge.description}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <a
          href={whatsappHref('general')}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: 'lg' }))}
        >
          <MessageCircle aria-hidden="true" />
          {nudge.whatsappLabel} <span className="sr-only">(opens in a new tab)</span>
        </a>
        <a
          href={mailtoHref('general')}
          className={cn(buttonVariants({ variant: 'glass', size: 'lg' }))}
        >
          <Mail aria-hidden="true" />
          {nudge.emailLabel}
        </a>
      </div>
    </GlassCard>
  )
}
