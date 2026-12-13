import type { LucideIcon } from 'lucide-react'

export interface HowItWorksStep {
  id: string
  icon: LucideIcon
  title: string
  body: string
  /** How often the step happens, e.g. "Once", "Quarterly". */
  cadence: string
}

export interface HowItWorksContent {
  eyebrow: string
  title: string
  description: string
  stepsLabel: string
  steps: readonly HowItWorksStep[]
  loop: {
    /** Step the cycle returns to (1-based), shown by the loop indicator. */
    returnToStep: number
    title: string
    label: string
  }
  payment: {
    title: string
    body: string
    cta: { label: string; href: string }
  }
}
