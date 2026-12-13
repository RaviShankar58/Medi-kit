import type { LucideIcon } from 'lucide-react'

import type { EnquiryIntent } from '@/types/content'

export interface ContactIntro {
  eyebrow: string
  title: string
  description: string
}

/** A primary way to reach us. Every channel is a plain link: there is no form or backend. */
export interface ContactChannel {
  id: 'whatsapp' | 'call' | 'email'
  title: string
  description: string
  /** Shown on the card, e.g. the phone number or email address. */
  detail: string
  href: string
  /** Opens in a new tab (WhatsApp). */
  external: boolean
  icon: LucideIcon
  /** The recommended channel gets the solid, high-contrast card. */
  primary?: boolean
}

/** Working hours or response time, shown as a labelled detail. */
export interface ContactDetail {
  id: string
  label: string
  value: string
  icon: LucideIcon
}

/** Shortcut for people who are not buying kits. */
export interface ContactQuickLink {
  intent: Extract<EnquiryIntent, 'partner' | 'sales' | 'investor'>
  title: string
  description: string
  whatsappHref: string
  mailtoHref: string
}

export interface ContactQuickLinks {
  title: string
  items: readonly ContactQuickLink[]
}
