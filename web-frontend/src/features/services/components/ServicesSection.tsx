import { Aurora } from '@/components/shared/Aurora'
import { Reveal } from '@/components/shared/Reveal'
import { Section } from '@/components/shared/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { sectionIds } from '@/config/site'
import { complianceReportSample, services, servicesIntro } from '@/data/services'
import { cn } from '@/lib/utils'

import { FeaturedServiceCard } from './FeaturedServiceCard'
import { ServiceCard } from './ServiceCard'

/**
 * Services (PRD FR-S1) as a bento grid. On large screens the featured card (compliance
 * documentation) takes a 2 × 2 block on the right and the other four fill a 2 × 2 grid beside it;
 * on tablets it spans the full width; on phones everything stacks in reading order.
 */
export function ServicesSection() {
  return (
    <Section id={sectionIds.services}>
      <Aurora tone="teal" className="-top-24 right-0 size-[38rem]" />
      <Aurora tone="green" className="bottom-0 -left-40 size-[36rem]" />
      <Aurora tone="amber" className="top-1/2 left-1/2 size-[28rem] -translate-x-1/2" />

      <SectionHeader
        sectionId={sectionIds.services}
        eyebrow={servicesIntro.eyebrow}
        title={servicesIntro.title}
        description={servicesIntro.description}
      />

      <ul className="mt-12 grid gap-5 md:mt-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {services.map((service, index) => (
          <Reveal
            as="li"
            key={service.id}
            delay={index * 70}
            className={cn('h-full', service.featured && 'md:col-span-2 lg:row-span-2')}
          >
            {service.featured ? (
              <FeaturedServiceCard service={service} report={complianceReportSample} />
            ) : (
              <ServiceCard service={service} />
            )}
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
