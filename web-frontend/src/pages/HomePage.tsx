import { HeroSection } from '@/features/hero'
import { HowItWorksSection } from '@/features/how-it-works'
import { KitsSection } from '@/features/kits'
import { ProblemSection } from '@/features/problem'
import { TeamSection } from '@/features/team'

// TEMPORARILY REMOVED (2026-12-13): kept, commented out, until the code is on GitHub; then delete.
// The section folders under src/features/ are untouched; uncomment an import and its
// element below to bring a section back.
// import { BusinessModelSection } from '@/features/business-model'
// import { ContactSection } from '@/features/contact'
// import { FaqSection } from '@/features/faq'
// import { IndustriesSection } from '@/features/industries'
// import { MarketSection } from '@/features/market'
// import { PlatformSection } from '@/features/platform'
// import { ServicesSection } from '@/features/services'
// import { WorkWithUsSection } from '@/features/work-with-us'

/**
 * The single-page site. Order follows the PRD message hierarchy for buyers: promise, problem,
 * how it works, the kits, then who we are.
 */
export function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <KitsSection />
      {/* <ServicesSection /> */}
      {/* <IndustriesSection /> */}
      {/* <PlatformSection /> */}
      {/* <MarketSection /> */}
      {/* <BusinessModelSection /> */}
      <TeamSection />
      {/* <WorkWithUsSection /> */}
      {/* <FaqSection /> */}
      {/* <ContactSection /> */}
    </>
  )
}
