import type { LucideIcon } from 'lucide-react'

import type { SourceRef } from '@/types/content'

/** One kit option in the Kits section. */
export interface KitTier {
  id: string
  /** Short audience chip at the top of the card, e.g. "Schools". */
  tag: string
  name: string
  /** Who the tier suits, e.g. "For schools, colleges and startups". */
  suitedFor: string
  icon: LucideIcon
  /** Indicative price band in whole rupees, from the founder's decks. */
  priceBand: { min: number; max: number }
  /** 4–6 category-level highlights. Exact contents are configured after a site assessment. */
  highlights: readonly string[]
}

export interface KitsIntro {
  eyebrow: string
  title: string
  description: string
}

export interface KitPricingCopy {
  /** Shown above the price band, e.g. "Indicative range". */
  label: string
  /** Unit after the band, e.g. "per kit". */
  unit: string
  /** Shown instead of the band when prices are not public. */
  onRequest: string
  /** Note under the cards when indicative prices are shown. */
  note: string
  /** Note under the cards when prices are hidden. */
  noteWhenHidden: string
}

/** A feature every tier shares (QR link, refill plan). */
export interface KitSharedFeature {
  id: string
  label: string
  icon: LucideIcon
}

/** The "Built around the OSH Rules 2026 contents list" panel. */
export interface ContentsListPanelCopy {
  title: string
  description: string
  /** The illustrative contents list from Annexure I, in order. */
  items: readonly string[]
  /** How many items stay visible on phones before "Show all". */
  mobilePreviewCount: number
  /** States that the list is illustrative and how kits are configured to it. */
  note: string
  /** The duty that stays with the employer (trained first-aiders). */
  dutyNote: string
  sources: readonly SourceRef[]
}

/** The "Smart QR Kit" callout. */
export interface SmartQrCopy {
  title: string
  description: string
  steps: readonly string[]
  tagline: string
  /** Visible caption under the sticker mockup. */
  caption: string
}
