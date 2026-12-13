import { Info } from 'lucide-react'

import { Aurora } from '@/components/shared/Aurora'
import { Reveal } from '@/components/shared/Reveal'
import { Section } from '@/components/shared/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { sectionIds } from '@/config/site'
import { kitPricing, kitsIntro, kitTiers, showIndicativePrices } from '@/data/kits'

import { KitCarousel } from './KitCarousel'
import { KitTierCard } from './KitTierCard'
// TEMPORARILY REMOVED (2026-12-13): kept, commented out, until the code is on GitHub; then delete.
// import { ContentsListPanel } from './ContentsListPanel'
// import { SmartQrCallout } from './SmartQrCallout'

interface KitsSectionProps {
  /** Defaults to the `showIndicativePrices` content flag in src/data/kits.ts. */
  showPrices?: boolean
}

/** Kits (PRD FR-P1/P2): the kit options in one swipeable row. */
export function KitsSection({ showPrices = showIndicativePrices }: KitsSectionProps) {
  return (
    <Section id={sectionIds.kits}>
      <Aurora tone="green" className="-top-16 -left-48 size-[40rem]" />
      <Aurora tone="teal" className="top-1/3 -right-56 size-[38rem]" />
      <Aurora tone="green" className="bottom-0 left-1/3 size-[34rem]" />

      <SectionHeader
        sectionId={sectionIds.kits}
        eyebrow={kitsIntro.eyebrow}
        title={kitsIntro.title}
        description={kitsIntro.description}
      />

      <Reveal className="mt-10 md:mt-12">
        <KitCarousel
          label="Kit options"
          itemClassName="w-[85%] sm:w-[58%] md:w-[calc((100%-2rem)/2.2)] lg:w-[calc((100%-4.5rem)/3.2)]"
        >
          {kitTiers.map((tier) => (
            <KitTierCard key={tier.id} tier={tier} showPrice={showPrices} />
          ))}
        </KitCarousel>
      </Reveal>

      <Reveal delay={120}>
        <p className="mx-auto mt-2 flex max-w-xl gap-2.5 text-sm leading-relaxed text-muted-foreground md:mx-0 md:max-w-3xl">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{showPrices ? kitPricing.note : kitPricing.noteWhenHidden}</span>
        </p>
      </Reveal>

      {/* TEMPORARILY REMOVED (2026-12-13): kept until the code is on GitHub; then delete.
      <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-12 lg:gap-6">
        <Reveal className="lg:col-span-7">
          <ContentsListPanel />
        </Reveal>
        <Reveal className="lg:col-span-5" delay={80}>
          <SmartQrCallout />
        </Reveal>
      </div>
      */}
    </Section>
  )
}
