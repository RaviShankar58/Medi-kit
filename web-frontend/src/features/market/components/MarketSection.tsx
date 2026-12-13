import { Aurora } from '@/components/shared/Aurora'
import { Reveal } from '@/components/shared/Reveal'
import { Section } from '@/components/shared/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { sectionIds } from '@/config/site'
import { marketFacts, marketIntro, marketRegulation, marketStats } from '@/data/market'

import { MarketFactCard } from './MarketFactCard'
import { RegulationPanel } from './RegulationPanel'
import { StatCard } from './StatCard'

/**
 * "Why now" for investors (nav label "Investors"): a deep green band that sets the investor
 * story apart. Only verified figures, each with a visible source.
 */
export function MarketSection() {
  return (
    <Section id={sectionIds.market} className="overflow-hidden bg-brand-950">
      <Aurora tone="green" className="-top-56 -left-48 size-[46rem] opacity-35" />
      <Aurora tone="teal" className="top-1/3 -right-64 size-[50rem] opacity-25" />
      <Aurora tone="green" className="-bottom-64 left-1/4 size-[42rem] opacity-25" />

      <SectionHeader
        sectionId={sectionIds.market}
        tone="inverted"
        eyebrow={marketIntro.eyebrow}
        title={marketIntro.title}
        description={marketIntro.description}
      />

      <ul aria-label="Key figures" className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3">
        {marketStats.map((stat, index) => (
          <Reveal as="li" key={stat.id} delay={index * 80}>
            <StatCard stat={stat} />
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-5 md:mt-6">
        <RegulationPanel content={marketRegulation} />
      </Reveal>

      <div className="mt-5 grid gap-5 md:mt-6 md:grid-cols-2">
        {marketFacts.map((fact, index) => (
          <Reveal key={fact.id} delay={index * 80}>
            <MarketFactCard fact={fact} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
