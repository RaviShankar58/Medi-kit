import { ArrowDown } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { whatsappHref } from '@/lib/contact'
import { cn } from '@/lib/utils'

import type { AudienceBase, WorkWithUsIntro } from '../types'

interface AudienceJumpLinksProps {
  panels: readonly AudienceBase[]
  intro: WorkWithUsIntro
}

/** Lets each audience jump to its own panel, and points buyers back to the quote section. */
export function AudienceJumpLinks({ panels, intro }: AudienceJumpLinksProps) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <nav aria-label="Ways to work with us">
        <ul className="flex flex-wrap gap-2">
          {panels.map((panel) => {
            const Icon = panel.icon
            return (
              <li key={panel.anchorId}>
                <a
                  href={`#${panel.anchorId}`}
                  className={cn(buttonVariants({ variant: 'glass', size: 'lg' }), 'pr-4 pl-3.5')}
                >
                  <Icon aria-hidden="true" className="text-primary" />
                  {panel.label}
                  <ArrowDown aria-hidden="true" className="size-3.5 text-muted-foreground" />
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
      <p className="text-[0.9375rem] text-muted-foreground">
        {intro.buyerPrompt}{' '}
        <a
          href={whatsappHref('quote')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center font-medium text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary"
        >
          {intro.buyerLinkLabel}
          <span className="sr-only"> (opens WhatsApp in a new tab)</span>
        </a>
      </p>
    </div>
  )
}
