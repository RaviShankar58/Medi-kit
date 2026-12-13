import type { LucideIcon } from 'lucide-react'

import type { KitTier } from '@/features/kits/types'
import type { SourceRef } from '@/types/content'

export type IndustrySegmentId = 'schools' | 'offices' | 'factories' | 'construction' | 'residential'

/** One industry tab (PRD FR-I1–I5). Every segment uses the same panel template. */
export interface IndustrySegment {
  id: IndustrySegmentId
  /** Tab label, e.g. "Schools & Colleges". */
  label: string
  /** Noun for the CTA: "Get a quote for your <ctaNoun>". */
  ctaNoun: string
  icon: LucideIcon
  /** The founder's launch-focus segment. Selected by default when set; all false for now. */
  focus: boolean
  /** One-line status shown above the summary, e.g. "Depends on your state". */
  status: string
  /** Short legal or guidance summary. Worded strictly from sourced facts. */
  whatApplies: string
  /** Optional detail points under the summary (e.g. what the central rules add). */
  keyPoints?: {
    intro: string
    items: readonly string[]
  }
  sources: readonly SourceRef[]
  whoIsResponsible: string
  /** 3–4 common risks on this kind of site. */
  typicalRisks: readonly string[]
  /** Kit tier we would start from; resolved to its name from the kits data. */
  recommendedKit: KitTier['id']
  /** 3–4 bullets. */
  howWeHelp: readonly string[]
  /** Optional reminder of a duty that stays with the client (e.g. trained first-aiders). */
  dutyNote?: string
}

export interface IndustriesIntro {
  eyebrow: string
  title: string
  description: string
}
