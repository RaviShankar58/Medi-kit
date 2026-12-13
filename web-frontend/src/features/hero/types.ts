import type { LucideIcon } from 'lucide-react'

export interface HeroLink {
  label: string
  href: string
}

/** A short service promise shown under the hero CTAs. Not a statistic. */
export interface HeroProofPoint {
  id: string
  icon: LucideIcon
  title: string
  detail: string
}

export interface HeroContent {
  eyebrow: string
  /** Rendered as one h1; `accent` is visually highlighted. */
  title: { lead: string; accent: string }
  /** Short lines typed out one after another under the h1 (all shown at once without motion). */
  typedLines: readonly string[]
  primaryCta: HeroLink
  secondaryCta: HeroLink
  /** Accessible name for the proof-point list. */
  proofLabel: string
  proofPoints: readonly HeroProofPoint[]
}

/* ------------------------------------------------------------------ */
/* Illustrative WhatsApp demo                                          */
/* ------------------------------------------------------------------ */

/** Kit-health level shown in the chat. Always rendered with a text label and an icon. */
export type DemoKitLevel = 'ok' | 'low' | 'out'

export interface DemoKitRow {
  name: string
  level: DemoKitLevel
  label: string
}

export interface DemoPriceLine {
  name: string
  quantity: string
  price: string
}

/** What the bot sends. Button labels are pictures of buttons, not controls. */
export type DemoBotMessage =
  | {
      kind: 'text'
      text: string
      /** Up to three reply buttons under the bubble. */
      buttons?: readonly string[]
      /** The single button of a WhatsApp list message, e.g. "View kits". */
      listButton?: string
    }
  | {
      kind: 'kit'
      title: string
      subtitle: string
      /** Who this phone is to the kit, e.g. "Linked to you as kit manager". */
      access: string
      rows: readonly DemoKitRow[]
      buttons: readonly string[]
    }
  | {
      kind: 'summary'
      title: string
      lines: readonly DemoPriceLine[]
      /** Extra lines under the prices, such as the delivery name and address. */
      details?: readonly string[]
      total: string
      note: string
      buttons: readonly string[]
    }
  | { kind: 'done'; title: string; reference: string; text: string }

/** The bottom sheet a WhatsApp list message opens. */
export interface DemoListSheet {
  title: string
  options: readonly { id: string; title: string; detail: string }[]
}

/** Where the animated tap lands. */
export type DemoTapTarget =
  | { on: 'send' }
  /** A reply button or list button on the latest bot message, by its label. */
  | { on: 'button'; label: string }
  | { on: 'option'; id: string }
  | { on: 'sheet-action' }
  | { on: 'scan-banner' }

/** One moment of the scripted demo. Timings live in the timeline, not in content. */
export type DemoBeat =
  /** The phone camera looks for a code. */
  | { kind: 'scan' }
  /** The camera has found the kit's code and offers to open WhatsApp. */
  | { kind: 'scan-found' }
  /** WhatsApp opens; `prefill` is the text a QR link puts in the message box. */
  | { kind: 'open-chat'; prefill?: string }
  /** The person types into the message box. */
  | { kind: 'type'; text: string }
  | { kind: 'tap'; target: DemoTapTarget }
  /** The message box is sent as the person's message. */
  | { kind: 'send' }
  /** A tapped button or list row is sent as the person's message; closes any open sheet. */
  | { kind: 'reply'; text: string }
  | { kind: 'bot-typing' }
  | { kind: 'bot'; message: DemoBotMessage }
  | { kind: 'sheet'; sheet: DemoListSheet }
  | { kind: 'select'; optionId: string }

/** A step of a flow, shown as one segment of the step bar under the phone. */
export interface DemoStage {
  id: string
  label: string
  description: string
  beats: readonly DemoBeat[]
}

export interface DemoFlow {
  id: string
  /** Tab label, e.g. "Order a kit". */
  label: string
  stages: readonly DemoStage[]
}

export interface WhatsAppDemoContent {
  /** Visible caption, e.g. "Illustrative". */
  caption: string
  /** Rest of the caption, e.g. "chat with sample kits, prices and names". */
  captionDetail: string
  contactName: string
  contactStatus: string
  /** Accessible name of the flow tabs. */
  flowsLabel: string
  flows: readonly DemoFlow[]
}
