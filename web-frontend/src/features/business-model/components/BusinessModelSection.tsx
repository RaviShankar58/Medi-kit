import { Aurora } from '@/components/shared/Aurora'
import { Reveal } from '@/components/shared/Reveal'
import { Section } from '@/components/shared/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { sectionIds } from '@/config/site'
import {
  businessModelIntro,
  goToMarket,
  investorCta,
  recurringLoop,
  roadmap,
  whyItCompounds,
} from '@/data/businessModel'

import { BusinessPointCard } from './BusinessPointCard'
import { InvestorCta } from './InvestorCta'
import { RecurringLoop } from './RecurringLoop'
import { RoadmapPhases } from './RoadmapPhases'

/**
 * How BasicKit makes money, for investors and partners: the recurring service loop, how it
 * reaches clients, why it compounds, the phased roadmap and an investor call to action.
 * No revenue figures, projections or earnings by design (founder approval pending).
 */
export function BusinessModelSection() {
  return (
    <Section id={sectionIds.businessModel}>
      <Aurora tone="green" className="top-40 -left-56 size-[40rem]" />
      <Aurora tone="teal" className="top-1/2 -right-56 size-[38rem]" />
      <Aurora tone="amber" className="bottom-40 left-1/3 size-[28rem]" />

      <SectionHeader
        sectionId={sectionIds.businessModel}
        eyebrow={businessModelIntro.eyebrow}
        title={businessModelIntro.title}
        description={businessModelIntro.description}
      />

      <Reveal className="mt-12 md:mt-16">
        <RecurringLoop content={recurringLoop} />
      </Reveal>

      <div className="mt-5 grid gap-5 md:mt-6 md:grid-cols-2">
        <Reveal>
          <BusinessPointCard list={goToMarket} />
        </Reveal>
        <Reveal delay={80}>
          <BusinessPointCard list={whyItCompounds} />
        </Reveal>
      </div>

      <div className="mt-16 md:mt-20">
        <RoadmapPhases content={roadmap} />
      </div>

      <Reveal className="mt-16 md:mt-20">
        <InvestorCta content={investorCta} />
      </Reveal>
    </Section>
  )
}
