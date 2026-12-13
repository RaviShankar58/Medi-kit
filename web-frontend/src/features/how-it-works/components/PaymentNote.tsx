import { IndianRupee } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { IconTile } from '@/components/shared/IconTile'
import { Reveal } from '@/components/shared/Reveal'
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import type { HowItWorksContent } from '../types'

interface PaymentNoteProps {
  payment: HowItWorksContent['payment']
  className?: string
}

/** "What you pay for": used items only. Visit charges are deliberately not mentioned. */
export function PaymentNote({ payment, className }: PaymentNoteProps) {
  return (
    <Reveal className={className}>
      <GlassCard
        variant="tint"
        className="mx-auto flex max-w-4xl flex-col gap-5 sm:flex-row sm:items-center md:gap-6"
      >
        <IconTile icon={IndianRupee} tone="brand" size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">
            {payment.title}
          </h3>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {payment.body}
          </p>
        </div>
        <a
          href={payment.cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: 'lg' }), 'w-full sm:w-auto')}
        >
          <WhatsAppIcon className="size-[1.125rem]" />
          {payment.cta.label}
          <span className="sr-only"> (opens WhatsApp in a new tab)</span>
        </a>
      </GlassCard>
    </Reveal>
  )
}
