import { ArrowRight } from 'lucide-react'

import { GlassCard } from '@/components/shared/GlassCard'
import { SourceNote } from '@/components/shared/SourceNote'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import type { SourceRef } from '@/types/content'

import type { FaqGroup, FaqRelatedLink } from '../types'

interface FaqAccordionGroupProps {
  group: FaqGroup
  sources: Readonly<Partial<Record<string, readonly SourceRef[]>>>
  relatedLinks: Readonly<Partial<Record<string, FaqRelatedLink>>>
}

/** Splits a plain-text answer into paragraphs (separated by blank lines). */
function toParagraphs(answer: string): string[] {
  return answer.split(/\n{2,}/).filter((paragraph) => paragraph.trim().length > 0)
}

/**
 * One titled group of questions in a single glass panel, iOS grouped-list style. Several answers
 * can be open at once. Closed answers stay in the DOM (`hidden="until-found"`), so browser
 * find-in-page can reveal them and the prerendered HTML contains every answer.
 */
export function FaqAccordionGroup({ group, sources, relatedLinks }: FaqAccordionGroupProps) {
  const titleId = `faq-group-${group.id}`
  return (
    <div>
      <p
        id={titleId}
        className="mb-3 px-1 text-sm font-semibold tracking-wide text-brand-700 uppercase"
      >
        {group.title}
      </p>
      <GlassCard variant="strong" className="p-1.5 sm:p-2 md:p-2">
        <Accordion multiple hiddenUntilFound role="group" aria-labelledby={titleId}>
          {group.items.map((item) => {
            const itemSources = sources[item.id]
            const related = relatedLinks[item.id]
            return (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border-border/70 px-3 sm:px-4"
              >
                <AccordionTrigger className="min-h-14 items-center gap-4 rounded-xl py-4 text-base font-semibold tracking-tight text-foreground hover:text-primary hover:no-underline aria-expanded:text-primary **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-primary">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pr-2 pb-5 text-[0.9375rem] leading-relaxed text-muted-foreground sm:pr-9">
                  {toParagraphs(item.answer).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {itemSources ? <SourceNote sources={itemSources} className="mt-3" /> : null}
                  {related ? (
                    <a
                      href={related.href}
                      className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-medium text-primary"
                    >
                      {related.label}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </a>
                  ) : null}
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </GlassCard>
    </div>
  )
}
