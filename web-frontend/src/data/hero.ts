import { BellRing, CalendarCheck, FileCheck, IndianRupee } from 'lucide-react'

import { sectionIds, siteConfig } from '@/config/site'
import type { DemoListSheet, HeroContent, WhatsAppDemoContent } from '@/features/hero/types'
import { whatsappHref } from '@/lib/contact'

/** Hero copy (PRD FR-H1). Proof points are service promises, not statistics. */
export const heroContent: HeroContent = {
  eyebrow: 'Never empty. Never expired.',
  title: {
    lead: 'We don’t just sell first-aid kits.',
    accent: 'We keep them ready.',
  },
  typedLines: [
    'One delivery. Then we keep every kit stocked and in date.',
    'Scheduled refills, expiry alerts and quarterly compliance reports.',
    'Built for schools, offices, factories, sites and societies.',
  ],
  primaryCta: { label: 'Get a quote', href: whatsappHref('quote') },
  secondaryCta: { label: 'See how refills work', href: `#${sectionIds.howItWorks}` },
  proofLabel: 'What the service includes',
  proofPoints: [
    { id: 'visits', icon: CalendarCheck, title: 'Refill visits', detail: '3–4 scheduled a year' },
    { id: 'alerts', icon: BellRing, title: 'Expiry alerts', detail: '30–60 days ahead' },
    { id: 'billing', icon: IndianRupee, title: 'Pay per use', detail: 'As per need' },
    { id: 'report', icon: FileCheck, title: 'Compliance report', detail: 'Every quarter' },
  ],
}

/**
 * Kit list in the ordering demo. Titles must match the tier names in `data/kits.ts` (a test
 * checks this); "from" prices are the bottom of each tier's indicative band. If indicative
 * prices are turned off there, revisit the prices shown in this demo too.
 */
const kitListSheet: DemoListSheet = {
  title: 'Our kits',
  options: [
    { id: 'basic', title: 'Basic School Kit', detail: 'Schools and colleges · from ₹2,000' },
    { id: 'standard', title: 'Standard Workplace Kit', detail: 'Offices · from ₹4,000' },
    {
      id: 'industrial',
      title: 'Industrial / Premium Kit',
      detail: 'Factories, sites · from ₹7,000',
    },
  ],
}

/**
 * The hero's animated WhatsApp demo. Sample data only, captioned "Illustrative" on the page.
 * The steps follow the WhatsApp bot as built (Backend-PRD §8.2): ordering a new kit by chat,
 * and opening a kit from its QR code to order a refill (cash on delivery in both).
 */
export const whatsappDemo: WhatsAppDemoContent = {
  caption: 'Illustrative',
  captionDetail: 'chat with sample kits, prices and names.',
  contactName: siteConfig.name,
  contactStatus: 'Business account',
  flowsLabel: `Two ways to use ${siteConfig.name} on WhatsApp`,
  flows: [
    {
      id: 'order',
      label: 'Order a kit',
      stages: [
        {
          id: 'hi',
          label: 'Say hi',
          description: 'Message us on WhatsApp. Any greeting starts the chat.',
          beats: [
            { kind: 'type', text: 'Hi' },
            { kind: 'tap', target: { on: 'send' } },
            { kind: 'send' },
          ],
        },
        {
          id: 'pick',
          label: 'Pick a kit',
          description: 'We reply with our kits and prices. Tap one and choose how many.',
          beats: [
            { kind: 'bot-typing' },
            {
              kind: 'bot',
              message: {
                kind: 'text',
                text: `Hi! 👋 Welcome to ${siteConfig.name}. Which first-aid kit do you need?`,
                listButton: 'View kits',
              },
            },
            { kind: 'tap', target: { on: 'button', label: 'View kits' } },
            { kind: 'sheet', sheet: kitListSheet },
            { kind: 'tap', target: { on: 'option', id: 'standard' } },
            { kind: 'select', optionId: 'standard' },
            { kind: 'tap', target: { on: 'sheet-action' } },
            { kind: 'reply', text: 'Standard Workplace Kit' },
            { kind: 'bot-typing' },
            {
              kind: 'bot',
              message: {
                kind: 'text',
                text: 'How many? ₹4,000 per kit.',
                buttons: ['1', '2', 'More than 2'],
              },
            },
            { kind: 'tap', target: { on: 'button', label: '1' } },
            { kind: 'reply', text: '1' },
          ],
        },
        {
          id: 'details',
          label: 'Add details',
          description: 'Type your name and delivery address, with PIN code.',
          beats: [
            { kind: 'bot-typing' },
            { kind: 'bot', message: { kind: 'text', text: 'Your name, please?' } },
            { kind: 'type', text: 'Priya Sharma' },
            { kind: 'tap', target: { on: 'send' } },
            { kind: 'send' },
            { kind: 'bot-typing' },
            {
              kind: 'bot',
              message: { kind: 'text', text: 'And the delivery address, with PIN code?' },
            },
            { kind: 'type', text: 'Plot 14, Sector 62, Noida 201309' },
            { kind: 'tap', target: { on: 'send' } },
            { kind: 'send' },
          ],
        },
        {
          id: 'confirm',
          label: 'Confirm',
          description: 'Check the summary and confirm. You pay cash on delivery.',
          beats: [
            { kind: 'bot-typing' },
            {
              kind: 'bot',
              message: {
                kind: 'summary',
                title: 'Order summary',
                lines: [{ name: 'Standard Workplace Kit', quantity: '× 1', price: '₹4,000' }],
                details: ['Priya Sharma', 'Plot 14, Sector 62, Noida 201309'],
                total: '₹4,000',
                note: 'Cash on delivery.',
                buttons: ['Confirm order', 'Cancel'],
              },
            },
            { kind: 'tap', target: { on: 'button', label: 'Confirm order' } },
            { kind: 'reply', text: 'Confirm order' },
          ],
        },
        {
          id: 'done',
          label: 'Done',
          description: 'You get a reference straight away, and our team calls to confirm.',
          beats: [
            { kind: 'bot-typing' },
            {
              kind: 'bot',
              message: {
                kind: 'done',
                title: 'Order received',
                reference: 'REQ-1001',
                text: 'Our team will call you to confirm delivery.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'qr',
      label: 'Scan kit QR',
      stages: [
        {
          id: 'scan',
          label: 'Scan the QR',
          description: 'Every kit has its own QR sticker. Scan it with the phone camera.',
          beats: [
            { kind: 'scan' },
            { kind: 'scan-found' },
            { kind: 'tap', target: { on: 'scan-banner' } },
          ],
        },
        {
          id: 'kit',
          label: 'See the kit',
          description:
            'WhatsApp opens with the kit’s code. Anyone can check the kit; people linked to it can order.',
          beats: [
            { kind: 'open-chat', prefill: 'KIT-OFFICE01' },
            { kind: 'tap', target: { on: 'send' } },
            { kind: 'send' },
            { kind: 'bot-typing' },
            {
              kind: 'bot',
              message: {
                kind: 'kit',
                title: 'Kit OFFICE01',
                subtitle: 'Reception, first floor',
                access: 'Linked to you as kit manager',
                rows: [
                  { name: 'Crepe bandage', level: 'ok', label: 'OK' },
                  { name: 'ORS sachets', level: 'low', label: 'Low' },
                  { name: 'Burn dressing', level: 'out', label: 'Out' },
                  { name: 'Antiseptic wipes', level: 'ok', label: 'OK' },
                ],
                buttons: ['Request refill', 'History'],
              },
            },
          ],
        },
        {
          id: 'refill',
          label: 'Request a refill',
          description: 'Tap Request refill. We price what is low or used up.',
          beats: [
            { kind: 'tap', target: { on: 'button', label: 'Request refill' } },
            { kind: 'reply', text: 'Request refill' },
            { kind: 'bot-typing' },
            {
              kind: 'bot',
              message: {
                kind: 'summary',
                title: 'Refill summary',
                lines: [
                  { name: 'ORS sachets', quantity: '× 10', price: '₹200' },
                  { name: 'Burn dressing', quantity: '× 2', price: '₹180' },
                ],
                total: '₹380',
                note: 'Cash on delivery. Prices include taxes.',
                buttons: ['Place order', 'Add an item'],
              },
            },
          ],
        },
        {
          id: 'done',
          label: 'Done',
          description: 'The refill is ordered. We deliver it and keep you posted in the chat.',
          beats: [
            { kind: 'tap', target: { on: 'button', label: 'Place order' } },
            { kind: 'reply', text: 'Place order' },
            { kind: 'bot-typing' },
            {
              kind: 'bot',
              message: {
                kind: 'done',
                title: 'Order placed',
                reference: 'ORD-5001',
                text: 'Total ₹380, cash on delivery. We’ll message you when it’s on its way.',
              },
            },
          ],
        },
      ],
    },
  ],
}
