import { ArrowRight } from 'lucide-react'

import { Aurora } from '@/components/shared/Aurora'
import { Section } from '@/components/shared/Section'
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon'
import { buttonVariants } from '@/components/ui/button'
import { sectionIds } from '@/config/site'
import { heroContent, whatsappDemo } from '@/data/hero'
import { cn } from '@/lib/utils'

import { HeroProofStrip } from './HeroProofStrip'
import { TypewriterLines } from './TypewriterLines'
import { WhatsAppDemo } from './WhatsAppDemo'

/**
 * First screen (PRD FR-H1). The h1 is the LCP element, so it is never animated; the copy
 * below it and the visual enter with staggered CSS `animate-fade-up` (motion-safe only).
 */
export function HeroSection() {
  const { eyebrow, title, typedLines, primaryCta, secondaryCta, proofLabel, proofPoints } =
    heroContent

  return (
    <Section id={sectionIds.hero} className="pt-28 pb-16 md:pt-36 md:pb-24">
      <Aurora tone="teal" className="top-24 -left-56 size-[34rem]" />

      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12 xl:gap-16">
        <div className="flex min-w-0 flex-col items-start">
          <p className="inline-flex w-fit items-center gap-2 rounded-full glass-subtle px-3 py-1 text-xs font-semibold tracking-wide text-brand-700 uppercase">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            {eyebrow}
          </p>

          <h1
            id={`${sectionIds.hero}-title`}
            className="mt-5 text-display font-semibold text-foreground"
          >
            {title.lead}{' '}
            <span className="bg-linear-to-br from-brand-600 to-brand-800 box-decoration-clone bg-clip-text text-transparent">
              {title.accent}
            </span>
          </h1>

          <TypewriterLines
            lines={typedLines}
            className="mt-6 motion-safe:animate-fade-up motion-safe:[animation-delay:80ms]"
          />

          <div className="mt-8 flex w-full flex-col gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:160ms] sm:w-auto sm:flex-row">
            <a
              href={primaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: 'xl' }), 'w-full sm:w-auto')}
            >
              <WhatsAppIcon className="size-5" />
              {primaryCta.label}
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              <ArrowRight
                aria-hidden="true"
                className="transition-transform duration-200 group-hover/button:translate-x-0.5"
              />
            </a>
            <a
              href={secondaryCta.href}
              className={cn(buttonVariants({ variant: 'glass', size: 'xl' }), 'w-full sm:w-auto')}
            >
              {secondaryCta.label}
            </a>
          </div>

          <HeroProofStrip
            label={proofLabel}
            items={proofPoints}
            className="mt-10 motion-safe:animate-fade-up motion-safe:[animation-delay:240ms]"
          />
        </div>

        <WhatsAppDemo
          content={whatsappDemo}
          className="motion-safe:animate-fade-up motion-safe:[animation-delay:320ms]"
        />
      </div>
    </Section>
  )
}
