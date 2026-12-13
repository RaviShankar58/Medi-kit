import type { FaqItem } from '@/types/content'

export interface FaqIntro {
  eyebrow: string
  title: string
  description: string
}

/** A titled set of questions rendered as one accordion. */
export interface FaqGroup {
  id: string
  title: string
  items: readonly FaqItem[]
}

/** An in-page link shown under an answer (answers themselves stay plain text for JSON-LD). */
export interface FaqRelatedLink {
  label: string
  href: string
}

export interface FaqNudge {
  title: string
  description: string
  whatsappLabel: string
  emailLabel: string
}
