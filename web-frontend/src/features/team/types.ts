import type { LucideIcon } from 'lucide-react'

export interface TeamIntro {
  eyebrow: string
  title: string
  description: string
}

/** One area of expertise in the "Who we are" grid (PRD FR-T1). No names or photos yet. */
export interface TeamPillar {
  id: string
  /** Area of expertise; rendered as the card heading. */
  title: string
  /** The headline fact, e.g. "3+ MBBS graduates". */
  highlight: string
  description: string
  icon: LucideIcon
}

/** The quality-control promise shown under the pillars. */
export interface QualityCheck {
  title: string
  description: string
  /** Short process labels, shown in order. */
  steps: readonly string[]
}
