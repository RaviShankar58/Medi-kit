import { BellRing, FileCheck2, PackageCheck, RefreshCw, Truck } from 'lucide-react'

import type { ComplianceReportSample, ServiceItem, ServicesIntro } from '@/features/services/types'

/**
 * Services (PRD FR-S1). Founder to confirm: visit frequency (3–4 a year), the 30–60 day alert
 * window, "pay only for what's used", the North Zone warehouse wording and the
 * earliest-expiry-first picking claim. The report preview is sample data, captioned as such.
 */
export const servicesIntro: ServicesIntro = {
  eyebrow: 'Services',
  title: 'Stocked, in date and on record, every quarter',
  description:
    'Five services keep every kit ready long after it is installed: supply, refills, records, logistics and monitoring.',
}

export const services: readonly ServiceItem[] = [
  {
    id: 'supply',
    title: 'Kit supply',
    summary: 'Kits configured to your site, headcount and risk, then installed and QR-linked.',
    points: ['Site assessment', 'Installed on site', 'QR-linked'],
    icon: PackageCheck,
  },
  {
    id: 'refill',
    title: 'Refill & restock',
    summary:
      'Used and expired items replaced on 3–4 scheduled visits a year, plus on-demand refills. You pay only for what is used.',
    points: ['3–4 visits a year', 'On-demand refills', 'Pay for what is used'],
    icon: RefreshCw,
  },
  {
    id: 'compliance',
    title: 'Compliance documentation',
    summary:
      'A kit register that records every item with its batch and expiry, and quarterly compliance reports ready for inspections and audits.',
    points: [
      'Kit register: every item, batch and expiry',
      'A quarterly compliance report for each site',
      'Ready to show at inspections and audits',
    ],
    quote: 'A quarterly report you can hand to the labour inspector.',
    icon: FileCheck2,
    featured: true,
  },
  {
    id: 'logistics',
    title: 'Logistics',
    summary:
      'Stock ships from our North Zone warehouse, picked earliest-expiry-first so nothing ages on our shelves.',
    points: ['North Zone warehouse', 'Earliest-expiry-first', 'Tracked delivery'],
    icon: Truck,
  },
  {
    id: 'monitoring',
    title: 'Advance monitoring',
    summary:
      'QR plus WhatsApp: expiry alerts 30–60 days ahead, low-stock alerts, and refill requests straight from the kit.',
    points: ['Expiry alerts', 'Low-stock alerts', 'Refill from the kit'],
    icon: BellRing,
  },
]

export const complianceReportSample: ComplianceReportSample = {
  title: 'Quarterly compliance report',
  caption: 'Sample layout, illustrative',
  site: 'Sample site',
  period: 'Jul–Sep 2026',
  stats: [
    { label: 'Kits checked', value: '6' },
    { label: 'Items replaced', value: '14' },
    { label: 'Visits done', value: '1 of 1' },
  ],
  registerTitle: 'Kit register (extract)',
  lines: [
    {
      item: 'Sterilised dressing pads, medium',
      batch: 'DP-2417',
      expiry: 'Mar 2028',
      status: 'in-date',
      statusLabel: 'In date',
    },
    {
      item: 'Povidone-iodine 10%',
      batch: 'PI-1180',
      expiry: 'Jan 2028',
      status: 'replaced',
      statusLabel: 'Replaced',
    },
    {
      item: 'ORS sachets',
      batch: 'OR-0932',
      expiry: 'Nov 2026',
      status: 'expiring',
      statusLabel: 'Expiry alert sent',
    },
    {
      item: 'Crepe bandage, 10 cm',
      batch: 'CB-2210',
      expiry: 'Jun 2029',
      status: 'low-stock',
      statusLabel: 'Low, refill booked',
    },
  ],
  footer: 'Prepared by BasicKit after the scheduled visit',
}
