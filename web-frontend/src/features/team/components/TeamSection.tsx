import { Aurora } from '@/components/shared/Aurora'
import { Reveal } from '@/components/shared/Reveal'
import { Section } from '@/components/shared/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { sectionIds } from '@/config/site'
import { qualityCheck, teamIntro, teamPillars } from '@/data/team'

import { QualityCheckStrip } from './QualityCheckStrip'
import { TeamPillarCard } from './TeamPillarCard'

/** "Who we are" (PRD FR-T1): four areas of expertise and the pre-dispatch quality check. */
export function TeamSection() {
  return (
    <Section id={sectionIds.team}>
      <Aurora tone="green" className="top-24 -left-48 size-[38rem]" />
      <Aurora tone="teal" className="-right-40 bottom-0 size-[34rem]" />

      <SectionHeader
        sectionId={sectionIds.team}
        eyebrow={teamIntro.eyebrow}
        title={teamIntro.title}
        description={teamIntro.description}
      />

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
        {teamPillars.map((pillar, index) => (
          <Reveal as="li" key={pillar.id} delay={index * 80}>
            <TeamPillarCard pillar={pillar} />
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-5" delay={120}>
        <QualityCheckStrip quality={qualityCheck} />
      </Reveal>
    </Section>
  )
}
