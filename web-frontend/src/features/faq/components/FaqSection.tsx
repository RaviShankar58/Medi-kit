import { Aurora } from '@/components/shared/Aurora'
import { Reveal } from '@/components/shared/Reveal'
import { Section } from '@/components/shared/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { sectionIds } from '@/config/site'
import { faqGroups, faqIntro, faqNudge, faqRelatedLinks, faqSources } from '@/data/faq'

import { FaqAccordionGroup } from './FaqAccordionGroup'
import { FaqContactNudge } from './FaqContactNudge'

/** FAQ: buyer questions first, then partner, sales and investor questions. */
export function FaqSection() {
  return (
    <Section id={sectionIds.faq}>
      <Aurora tone="teal" className="top-10 -left-40 size-[34rem]" />
      <Aurora tone="green" className="-right-40 bottom-10 size-[38rem]" />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHeader
            sectionId={sectionIds.faq}
            eyebrow={faqIntro.eyebrow}
            title={faqIntro.title}
            description={faqIntro.description}
          />
          <Reveal delay={80}>
            <FaqContactNudge nudge={faqNudge} />
          </Reveal>
        </div>

        <div className="flex flex-col gap-10 lg:col-span-7">
          {faqGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 80}>
              <FaqAccordionGroup
                group={group}
                sources={faqSources}
                relatedLinks={faqRelatedLinks}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
