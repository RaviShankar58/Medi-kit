import type { LucideIcon } from 'lucide-react'

export interface BusinessModelIntro {
  eyebrow: string
  title: string
  description: string
}

/** One step of the recurring loop; numbered in the diagram and the list. */
export interface LoopStep {
  id: string
  title: string
  description: string
}

export interface RecurringLoopContent {
  title: string
  description: string
  /** Shown in the centre of the loop diagram. Operational cadence, not a financial figure. */
  hubValue: string
  hubLabel: string
  steps: readonly LoopStep[]
  repeatNote: string
}

export interface BusinessPoint {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

export interface BusinessPointList {
  title: string
  points: readonly BusinessPoint[]
}

export type RoadmapStatus = 'in-progress' | 'planned'

export interface RoadmapItem {
  title: string
  detail?: string
}

/** A roadmap phase. No dates by design. */
export interface RoadmapPhase {
  id: string
  label: string
  title: string
  status: RoadmapStatus
  statusLabel: string
  items: readonly RoadmapItem[]
}

export interface RoadmapContent {
  title: string
  description: string
  phases: readonly RoadmapPhase[]
}

export interface InvestorCtaContent {
  title: string
  description: string
  whatsappLabel: string
  emailLabel: string
  teamLabel: string
}
