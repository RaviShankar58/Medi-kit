import type { CSSProperties } from 'react'

import { Aurora } from '@/components/shared/Aurora'
import { Section } from '@/components/shared/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { sectionIds } from '@/config/site'
import { howItWorksContent } from '@/data/howItWorks'

import { STEP_STAGGER_MS } from '../motion'
import { LoopIndicator } from './LoopIndicator'
import { PaymentNote } from './PaymentNote'
import { StepTimeline } from './StepTimeline'

/** The five-step refill cycle (PRD FR-H3 / FR-S2 / FR-S4), shown as a loop. */
export function HowItWorksSection() {
  const { eyebrow, title, description, stepsLabel, steps, loop, payment } = howItWorksContent
  const timelineStyle = { '--steps': steps.length } as CSSProperties

  return (
    <Section id={sectionIds.howItWorks}>
      <Aurora tone="green" className="top-1/4 -right-48 size-[36rem]" />
      <Aurora tone="teal" className="bottom-24 -left-48 size-[32rem]" />

      <SectionHeader
        sectionId={sectionIds.howItWorks}
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <div style={timelineStyle} className="mt-12 md:mt-16">
        <StepTimeline label={stepsLabel} steps={steps} />
        <LoopIndicator
          loop={loop}
          stepCount={steps.length}
          delay={steps.length * STEP_STAGGER_MS}
        />
      </div>

      <PaymentNote payment={payment} className="mt-14 md:mt-16" />
    </Section>
  )
}
