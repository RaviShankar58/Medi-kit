import type { LucideIcon } from 'lucide-react'

import type { SourceRef } from '@/types/content'

export interface ProblemQuestion {
  id: string
  text: string
}

/** One way an unmanaged first-aid kit fails. */
export interface FailureMode {
  id: string
  icon: LucideIcon
  tone: 'alert' | 'warning'
  title: string
  /** One-line definition shown as the card's lead. */
  summary: string
  body: string
  /**
   * Optional photo for the card's header, e.g. `/images/problem/empty.webp` (put the file in
   * `public/images/problem/`). Without one, the card shows a tinted illustration instead.
   */
  image?: { src: string; alt: string; width: number; height: number }
}

/** A single sourced data point. Must always render with its SourceNote. */
export interface ProblemEvidence {
  /** Large visual figure, e.g. "13%". Hidden from screen readers; `statement` repeats it. */
  figure: string
  statement: string
  sources: readonly SourceRef[]
}

export interface ProblemContent {
  eyebrow: string
  title: string
  description: string
  questionsLabel: string
  questions: readonly ProblemQuestion[]
  failureModesLabel: string
  failureModes: readonly FailureMode[]
  /** Accessible name and visible label of the rotating statistics card. */
  evidenceLabel: string
  /** Shown one at a time in a rotating card. Empty hides the card. */
  evidence: readonly ProblemEvidence[]
  /** Opens the section, above the heading. */
  lead: {
    statement: string
    followUp: string
  }
}
