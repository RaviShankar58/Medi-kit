import {
  BellRing,
  BookOpenText,
  Building2,
  ClipboardCheck,
  CreditCard,
  FileClock,
  History,
  ListChecks,
  MonitorSmartphone,
  MousePointerClick,
  PackagePlus,
  Printer,
  QrCode,
  ReceiptIndianRupee,
  Repeat,
  ScrollText,
  ShieldCheck,
  Truck,
  Warehouse,
} from 'lucide-react'

import type {
  BatchTraceContent,
  ChatMockupContent,
  PlatformFeatureCard,
  PlatformFeatureGroup,
  PlatformIntro,
} from '@/features/platform/types'

/**
 * Platform section. "Live in pilot" lists only what the backend has built and runs in the pilot
 * (phases 0 to 3, see DOCs/Backend-PRD.md §2). Founder to confirm the pilot wording and date.
 */
export const platformIntro: PlatformIntro = {
  eyebrow: 'Platform',
  title: 'Scan the kit. Message us on WhatsApp. The refill is on its way.',
  description:
    'Every kit carries a QR code that opens a WhatsApp chat for that kit, so people on site can check it, learn how to use each item and ask for a refill. Behind the chat, our operations console tracks every item by batch and expiry.',
  liveNote: 'Built and running in pilot, as of November 2026.',
}

export const platformLiveGroups: readonly PlatformFeatureGroup[] = [
  {
    id: 'kit',
    title: 'For people at the kit',
    description: 'Everything happens in a WhatsApp chat. There is no app to install.',
    features: [
      {
        id: 'qr',
        title: 'A QR code on every kit',
        description:
          'Scanning it opens a WhatsApp chat for that kit. The code goes through our own link, so printed stickers keep working, and we can rotate it if a sticker is compromised.',
        icon: QrCode,
      },
      {
        id: 'dashboard',
        title: 'Kit dashboard and item guidance',
        description:
          'Every item’s level (OK, low or out), plus what each item is, when and how to use it, and its warnings.',
        icon: ListChecks,
      },
      {
        id: 'use-refill',
        title: 'Mark used, request a refill',
        description:
          'Mark items used, then request a refill for one item or for everything that is low.',
        icon: MousePointerClick,
      },
      {
        id: 'order',
        title: 'Priced order, cash on delivery',
        description:
          'A priced refill summary before the order is placed, and a tap to confirm the restock when it arrives.',
        icon: ReceiptIndianRupee,
      },
      {
        id: 'history',
        title: 'History, orders and updates',
        description:
          'Kit history; order status, approval and cancellation; and order updates in the chat.',
        icon: History,
      },
      {
        id: 'new-kit',
        title: 'A new kit in five questions',
        description: 'Order a new kit from the same chat by answering five quick questions.',
        icon: PackagePlus,
      },
    ],
  },
  {
    id: 'ops',
    title: 'For our operations team',
    description: 'A web console that runs every kit from the warehouse to the wall.',
    features: [
      {
        id: 'accounts',
        title: 'Accounts, sites and roles',
        description: 'Each client’s sites and people, with an order limit for managers.',
        icon: Building2,
      },
      {
        id: 'commissioning',
        title: 'Kit commissioning and QR printing',
        description: 'New kits are set up from standard kits, with a QR code to print.',
        icon: Printer,
      },
      {
        id: 'warehouse',
        title: 'Warehouse receiving and picking',
        description: 'Stock is received into the warehouse and picked earliest-expiry-first.',
        icon: Warehouse,
      },
      {
        id: 'shipments',
        title: 'Shipments and delivery',
        description: 'Orders are packed, sent and marked delivered.',
        icon: Truck,
      },
      {
        id: 'audits',
        title: 'Physical kit audits',
        description: 'Counts of what is actually in each kit, recorded.',
        icon: ClipboardCheck,
      },
      {
        id: 'ledger',
        title: 'Append-only stock ledger',
        description: 'Tracks every item’s batch and expiry. Entries are added, never edited.',
        icon: ScrollText,
      },
      {
        id: 'audit-log',
        title: 'Full audit log',
        description: 'Every change made by our staff is recorded.',
        icon: FileClock,
      },
    ],
  },
]

export const platformAccessModel: PlatformFeatureCard = {
  title: 'Open in an emergency, controlled for spending',
  features: [
    {
      id: 'guidance',
      title: 'Guidance is never locked',
      description: 'Anyone holding the kit can always read the guidance in an emergency.',
      icon: BookOpenText,
    },
    {
      id: 'spending',
      title: 'Only authorised people spend',
      description:
        'Managers order within a limit set for the account. Above it, an owner or admin approves in the chat.',
      icon: ShieldCheck,
    },
  ],
}

export const platformComingNext: PlatformFeatureCard = {
  title: 'What we are building next',
  features: [
    {
      id: 'payments',
      title: 'Online payments and GST invoices',
      description: 'Pay by UPI or card, with a GST invoice for every order.',
      icon: CreditCard,
    },
    {
      id: 'alerts',
      title: 'Scheduled expiry and low-stock alerts',
      description: 'Sent proactively, even when nobody has messaged us recently.',
      icon: BellRing,
    },
    {
      id: 'portal',
      title: 'Client web portal',
      description:
        'Kit register, refill history and report downloads, with sign-in by a one-time code sent from WhatsApp.',
      icon: MonitorSmartphone,
    },
    {
      id: 'subscriptions',
      title: 'Subscriptions',
      description: 'Plans that bundle the scheduled service.',
      icon: Repeat,
    },
  ],
}

/** Illustrative conversation: sample kit, items and prices (captioned as such in the UI). */
export const platformChat: ChatMockupContent = {
  contactName: 'BasicKit',
  contactStatus: 'Kit assistant',
  caption: 'Illustrative conversation.',
  captionDetail: 'Sample kit, items and prices.',
  messages: [
    { id: 'scan', from: 'user', kind: 'text', text: 'KIT-OFFICE01', time: '10:02' },
    {
      id: 'dashboard',
      from: 'bot',
      kind: 'dashboard',
      title: 'Kit OFFICE01',
      subtitle: 'Reception, first floor',
      rows: [
        { name: 'Crepe bandage', status: 'ok', statusLabel: 'OK' },
        { name: 'ORS sachets', status: 'low', statusLabel: 'Low' },
        { name: 'Burn dressing', status: 'low', statusLabel: 'Low' },
        { name: 'Antiseptic wipes', status: 'ok', statusLabel: 'OK' },
      ],
      actions: ['Request refill', 'History'],
      time: '10:02',
    },
    { id: 'tap-refill', from: 'user', kind: 'text', text: 'Request refill', time: '10:03' },
    {
      id: 'summary',
      from: 'bot',
      kind: 'summary',
      title: 'Refill summary',
      lines: [
        { name: 'ORS sachets', quantity: '× 10', price: '₹200' },
        { name: 'Burn dressing', quantity: '× 2', price: '₹180' },
      ],
      total: '₹380',
      note: 'Cash on delivery. Prices include taxes.',
      actions: ['Place order', 'Add an item'],
      time: '10:03',
    },
    { id: 'tap-order', from: 'user', kind: 'text', text: 'Place order', time: '10:03' },
    {
      id: 'confirmation',
      from: 'bot',
      kind: 'confirmation',
      title: 'Order placed',
      reference: 'ORD-5001',
      body: 'Total ₹380, cash on delivery. We will message you when it is on its way.',
      time: '10:04',
    },
  ],
}

/** Illustrative rows (captioned as sample data in the UI). Consistent with the chat above. */
export const platformBatchTrace: BatchTraceContent = {
  title: 'Batch traceability',
  description:
    'The stock ledger records every unit by batch and expiry, so any item can be traced from the warehouse to the kit it sits in.',
  caption: 'Illustrative sample data.',
  rows: [
    {
      id: 'ors-transit',
      item: 'ORS sachets',
      batch: '2411-A',
      expiry: 'Jun 2028',
      location: 'In transit, ORD-5001',
    },
    {
      id: 'burn-transit',
      item: 'Burn dressing',
      batch: '2502-C',
      expiry: 'Mar 2028',
      location: 'In transit, ORD-5001',
    },
    {
      id: 'burn-kit',
      item: 'Burn dressing',
      batch: '2312-B',
      expiry: 'Dec 2026',
      location: 'KIT-OFFICE01',
    },
    {
      id: 'bandage-kit',
      item: 'Crepe bandage',
      batch: '2504-A',
      expiry: 'Aug 2029',
      location: 'KIT-OFFICE01',
    },
  ],
}
