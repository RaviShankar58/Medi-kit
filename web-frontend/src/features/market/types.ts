import type { LucideIcon } from 'lucide-react'

import type { SourceRef } from '@/types/content'

export interface MarketIntro {
  eyebrow: string
  title: string
  description: string
}

/** A headline figure. Every stat must carry at least one source (PRD FR-M2). */
export interface MarketStat {
  id: string
  /** Shown with an "approximately" marker (visible "~", read as "about"). */
  approximate?: boolean
  /** The number itself, e.g. "2.67". */
  value: string
  /** Indian unit shown smaller after the number, e.g. "lakh" or "crore". */
  unit?: string
  /** International equivalent for readers outside India, e.g. "about 71 million". */
  equivalent?: string
  /** What the number counts; completes the sentence that starts with the number. */
  label: string
  icon: LucideIcon
  sources: readonly SourceRef[]
}

export interface RegulationMilestone {
  id: string
  date: string
  title: string
  description: string
}

export interface RegulationRequirement {
  id: string
  text: string
  icon: LucideIcon
}

export interface RegulationContent {
  eyebrow: string
  title: string
  summary: string
  requirementsIntro: string
  requirements: readonly RegulationRequirement[]
  /** Makes clear what stays the employer's duty; avoids implying BasicKit alone satisfies the law. */
  dutyNote: string
  timelineLabel: string
  milestones: readonly RegulationMilestone[]
  sources: readonly SourceRef[]
}

/** A sourced statement shown as a card (schools, market structure). */
export interface MarketFact {
  id: string
  title: string
  body: string
  icon: LucideIcon
  /** Small tag, e.g. "Our observation", when the source is BasicKit itself. */
  tag?: string
  sources: readonly SourceRef[]
}
