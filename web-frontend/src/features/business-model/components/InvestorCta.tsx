import { ArrowRight, Mail, MessageCircle } from 'lucide-react'

import { Aurora } from '@/components/shared/Aurora'
import { buttonVariants } from '@/components/ui/button'
import { sectionIds } from '@/config/site'
import { mailtoHref, whatsappHref } from '@/lib/contact'
import { cn } from '@/lib/utils'

import type { InvestorCtaContent } from '../types'

interface InvestorCtaProps {
  content: InvestorCtaContent
}

/** Closing investor call to action: WhatsApp or email with a pre-filled message. Nothing is submitted here. */
export function InvestorCta({ content }: InvestorCtaProps) {
  return (
    <div className="relative isolate overflow-hidden rounded-3xl bg-brand-950 p-6 text-white shadow-[0_24px_60px_-24px_var(--color-brand-900)] ring-1 ring-white/10 sm:p-8 md:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
      <Aurora tone="green" className="-top-40 -left-24 size-[30rem] opacity-40" />
      <Aurora tone="teal" className="-right-32 -bottom-48 size-[30rem] opacity-25" />

      <div className="max-w-xl">
        <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{content.title}</h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/80">{content.description}</p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:mt-0 lg:shrink-0 lg:justify-end">
        <a
          href={whatsappHref('investor')}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: 'inverted', size: 'lg' }),
            'focus-visible:ring-white/70',
          )}
        >
          <MessageCircle aria-hidden="true" />
          {content.whatsappLabel}
          <span className="sr-only">: investor deck (opens in a new tab)</span>
        </a>
        <a
          href={mailtoHref('investor')}
          className={cn(
            buttonVariants({ variant: 'ghost', size: 'lg' }),
            'text-white ring-1 ring-white/30 hover:bg-white/10 hover:text-white focus-visible:ring-white/70',
          )}
        >
          <Mail aria-hidden="true" />
          {content.emailLabel}
          <span className="sr-only">: investor deck</span>
        </a>
        <a
          href={`#${sectionIds.team}`}
          className="group/link inline-flex min-h-11 items-center gap-2 px-2 text-[0.9375rem] font-medium text-white underline decoration-white/35 underline-offset-4 hover:decoration-white focus-visible:outline-white"
        >
          {content.teamLabel}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
          />
        </a>
      </div>
    </div>
  )
}
