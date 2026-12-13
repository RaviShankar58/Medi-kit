import { HeroSection } from '@/features/hero'
import { HowItWorksSection } from '@/features/how-it-works'
import { KitsSection } from '@/features/kits'
import { ProblemSection } from '@/features/problem'
import { TeamSection } from '@/features/team'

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
      <TeamSection />
    </>
  )
}
