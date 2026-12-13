import { BellRing, ClipboardList, FileCheck, PackageCheck, Truck } from 'lucide-react'

import type { HowItWorksContent } from '@/features/how-it-works/types'
import { whatsappHref } from '@/lib/contact'

/**
 * The five-step refill cycle (PRD FR-H3, FR-S2, FR-S4). Step 1 happens once; steps 2–5 repeat.
 * Do not mention visit charges here: that policy is not decided yet.
 */
export const howItWorksContent: HowItWorksContent = {
  eyebrow: 'How it works',
  title: 'One install. Then a refill cycle that keeps it ready.',
  description:
    'Step 1 happens once. Steps 2 to 5 repeat through the year, so the kit on your wall stays stocked, in date and on record.',
  stepsLabel: 'The refill cycle, step by step',
  steps: [
    {
      id: 'install',
      icon: PackageCheck,
      title: 'Kit installed',
      body: 'Configured to your site and headcount, and QR-linked so anyone can reach us from the box.',
      cadence: 'Once',
    },
    {
      id: 'alerts',
      icon: BellRing,
      title: 'Alerts',
      body: 'Low-stock alerts as items are used, and expiry alerts 30–60 days before anything goes out of date.',
      cadence: 'Ongoing',
    },
    {
      id: 'order',
      icon: ClipboardList,
      title: 'Refill order generated',
      body: 'Raised from the visit schedule, an alert, or a WhatsApp request from the kit’s QR code.',
      cadence: 'As needed',
    },
    {
      id: 'restock',
      icon: Truck,
      title: 'Delivery and restock',
      body: '3–4 scheduled visits a year, plus on-demand refills. You pay only for what was used.',
      cadence: '3–4× a year',
    },
    {
      id: 'report',
      icon: FileCheck,
      title: 'Compliance report',
      body: 'A quarterly record of checks, refills and expiry dates, ready for labour inspectors.',
      cadence: 'Quarterly',
    },
  ],
  loop: {
    returnToStep: 2,
    title: 'Back to step 2',
    label: 'Steps 2 to 5 repeat through the year',
  },
  payment: {
    title: 'What you pay for',
    body: 'Only the medicines and items your site actually used. Each refill is billed for what was taken from the kit, not for a new box.',
    cta: { label: 'Get a quote', href: whatsappHref('quote') },
  },
}
