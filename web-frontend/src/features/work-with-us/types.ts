import type { LucideIcon } from 'lucide-react'

export interface WorkWithUsIntro {
  eyebrow: string
  title: string
  description: string
  /** Steers buyers who land here to the quote section. */
  buyerPrompt: string
  buyerLinkLabel: string
}

export interface ContactLinkCopy {
  label: string
  /** Visually hidden context appended to the label, e.g. "about becoming a licensed partner". */
  srSuffix?: string
}

/** WhatsApp and email hand-offs for one audience (no backend: links only). */
export interface AudienceContact {
  whatsappHref: string
  mailtoHref: string
  whatsapp: ContactLinkCopy
  email: ContactLinkCopy
}

/** What every audience panel shares: a clear label so buyers know it is not for them. */
export interface AudienceBase {
  /** In-page anchor for the panel, e.g. "work-with-us-partners". */
  anchorId: string
  /** Panel heading (h3) and jump-link label, e.g. "Licensed partners". */
  label: string
  /** Who the panel is for, shown as a pill above the heading. */
  audience: string
  headline: string
  summary: string
  icon: LucideIcon
  contact: AudienceContact
}

export interface RoleSplit {
  who: string
  items: readonly string[]
}

export interface PilotPhase {
  name: string
  detail: string
}

export interface PartnerOffer extends AudienceBase {
  rolesTitle: string
  /** The licence holder's role first, then BasicKit's. */
  roles: readonly [RoleSplit, RoleSplit]
  pilot: { title: string; phases: readonly PilotPhase[]; note: string }
  safeguards: { title: string; items: readonly string[] }
  nextSteps: { title: string; items: readonly string[] }
}

export interface SalesTrack {
  name: string
  detail: string
}

export interface TimelineStep {
  when: string
  what: string
}

export interface SalesOffer extends AudienceBase {
  tracksTitle: string
  tracks: readonly SalesTrack[]
  benefits: { title: string; items: readonly string[] }
  timeline: { title: string; steps: readonly TimelineStep[] }
  earningsNote: string
}

export interface InPageLink {
  label: string
  href: string
}

export interface InvestorOffer extends AudienceBase {
  /** Schematic of one install followed by 3–4 scheduled visits a year. */
  model: {
    caption: string
    years: readonly string[]
    installLabel: string
    visitLabel: string
    optionalVisitLabel: string
  }
  points: readonly string[]
  links: readonly InPageLink[]
}
