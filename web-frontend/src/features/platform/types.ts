import type { LucideIcon } from 'lucide-react'

export interface PlatformIntro {
  eyebrow: string
  title: string
  description: string
  /** One line under the "Live in pilot" badge. */
  liveNote: string
}

/** One capability in a feature list (pilot or coming next). */
export interface PlatformFeature {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

/** A group of live capabilities, e.g. "For people at the kit". */
export interface PlatformFeatureGroup {
  id: string
  title: string
  description: string
  features: readonly PlatformFeature[]
}

/** A titled card with a short list of capabilities (access model, coming next). */
export interface PlatformFeatureCard {
  title: string
  features: readonly PlatformFeature[]
}

/* ------------------------------------------------------------------ */
/* Illustrative chat mockup                                            */
/* ------------------------------------------------------------------ */

/**
 * Kit-health level shown in the chat dashboard: the three levels the built dashboard shows
 * (Backend-PRD §8.2). Always rendered with a text label and icon.
 */
export type KitItemStatus = 'ok' | 'low' | 'out'

export interface ChatKitRow {
  name: string
  status: KitItemStatus
  statusLabel: string
}

export interface ChatOrderLine {
  name: string
  quantity: string
  price: string
}

interface ChatMessageBase {
  id: string
  /** Display time inside the mockup, e.g. "10:02". Static so render output is deterministic. */
  time: string
}

export interface ChatUserText extends ChatMessageBase {
  from: 'user'
  kind: 'text'
  text: string
}

export interface ChatBotDashboard extends ChatMessageBase {
  from: 'bot'
  kind: 'dashboard'
  title: string
  subtitle: string
  rows: readonly ChatKitRow[]
  actions: readonly string[]
}

export interface ChatBotSummary extends ChatMessageBase {
  from: 'bot'
  kind: 'summary'
  title: string
  lines: readonly ChatOrderLine[]
  total: string
  note: string
  actions: readonly string[]
}

export interface ChatBotConfirmation extends ChatMessageBase {
  from: 'bot'
  kind: 'confirmation'
  title: string
  reference: string
  body: string
}

export type ChatMessage = ChatUserText | ChatBotDashboard | ChatBotSummary | ChatBotConfirmation

export interface ChatMockupContent {
  contactName: string
  contactStatus: string
  caption: string
  captionDetail: string
  messages: readonly ChatMessage[]
}

/* ------------------------------------------------------------------ */
/* Batch traceability mini-table                                       */
/* ------------------------------------------------------------------ */

export interface BatchRow {
  id: string
  item: string
  batch: string
  expiry: string
  location: string
}

export interface BatchTraceContent {
  title: string
  description: string
  caption: string
  rows: readonly BatchRow[]
}
