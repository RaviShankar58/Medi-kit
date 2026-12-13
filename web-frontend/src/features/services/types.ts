import type { LucideIcon } from 'lucide-react'

export type ServiceId = 'supply' | 'refill' | 'compliance' | 'logistics' | 'monitoring'

/** One of the five services (PRD FR-S1). */
export interface ServiceItem {
  id: ServiceId
  title: string
  summary: string
  /** 2–3 short specifics shown as a list. */
  points: readonly string[]
  icon: LucideIcon
  /** The large bento card. Exactly one service should set this. */
  featured?: boolean
  /** Optional one-line promise shown on the card. */
  quote?: string
}

export interface ServicesIntro {
  eyebrow: string
  title: string
  description: string
}

/** Status of one line in the sample kit register. Styled ok = success, warnings = warning. */
export type ReportLineStatus = 'in-date' | 'replaced' | 'expiring' | 'low-stock'

export interface ReportLine {
  item: string
  batch: string
  expiry: string
  status: ReportLineStatus
  statusLabel: string
}

/** Sample data for the illustrative "Quarterly compliance report" preview. */
export interface ComplianceReportSample {
  title: string
  /** Visible caption marking the mockup as illustrative. */
  caption: string
  site: string
  period: string
  stats: readonly { label: string; value: string }[]
  registerTitle: string
  lines: readonly ReportLine[]
  footer: string
}
