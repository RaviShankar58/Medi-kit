import { Aurora } from '@/components/shared/Aurora'
import { Reveal } from '@/components/shared/Reveal'
import { Section } from '@/components/shared/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { sectionIds } from '@/config/site'
import {
  audiencePanels,
  investorOffer,
  partnerOffer,
  salesOffer,
  workWithUsIntro,
} from '@/data/workWithUs'

import { AudienceJumpLinks } from './AudienceJumpLinks'
import { InvestorPanel } from './InvestorPanel'
import { PartnerPanel } from './PartnerPanel'
import { SalesPanel } from './SalesPanel'

/**
 * Work with us: three clearly separated audiences (licensed partners, sales team, investors),
 * each in its own labelled panel with WhatsApp and email hand-offs.
 */
export function WorkWithUsSection() {
  return (
    <Section id={sectionIds.workWithUs}>
      <Aurora tone="green" className="top-48 -right-48 size-[42rem]" />
      <Aurora tone="teal" className="top-[52%] -left-56 size-[38rem]" />
      <Aurora tone="amber" className="right-1/4 -bottom-24 size-[30rem]" />

      <SectionHeader
        sectionId={sectionIds.workWithUs}
        eyebrow={workWithUsIntro.eyebrow}
        title={workWithUsIntro.title}
        description={workWithUsIntro.description}
      />

      <Reveal className="mt-8" delay={60}>
        <AudienceJumpLinks panels={audiencePanels} intro={workWithUsIntro} />
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <Reveal
          as="article"
          id={partnerOffer.anchorId}
          aria-labelledby={`${partnerOffer.anchorId}-title`}
          className="group lg:col-span-12"
        >
          <PartnerPanel offer={partnerOffer} />
        </Reveal>
        <Reveal
          as="article"
          id={salesOffer.anchorId}
          aria-labelledby={`${salesOffer.anchorId}-title`}
          className="group lg:col-span-7"
        >
          <SalesPanel offer={salesOffer} />
        </Reveal>
        <Reveal
          as="article"
          id={investorOffer.anchorId}
          aria-labelledby={`${investorOffer.anchorId}-title`}
          className="group lg:col-span-5"
          delay={90}
        >
          <InvestorPanel offer={investorOffer} />
        </Reveal>
      </div>
    </Section>
  )
}
