import { BriefcaseBusiness, Cpu, Stethoscope, Warehouse } from 'lucide-react'

import type { QualityCheck, TeamIntro, TeamPillar } from '@/features/team/types'

/**
 * "Who we are" (PRD FR-T1). Founder to confirm: the headcounts and the one-line description
 * of each pillar's work. No names, photos, testimonials, client logos or certifications yet.
 */
export const teamIntro: TeamIntro = {
  eyebrow: 'Who we are',
  title: 'Medical, technology and operations expertise in one team',
  description:
    'BasicKit is built by medical graduates, engineers and an operations team that runs its own warehouse, so the kit on your wall stays stocked, in date and on record.',
}

export const teamPillars: readonly TeamPillar[] = [
  {
    id: 'medical',
    title: 'Medical expertise',
    highlight: '3+ MBBS graduates',
    description:
      'Medical graduates guide what goes into each kit and how every item is explained to the people who use it.',
    icon: Stethoscope,
  },
  {
    id: 'technology',
    title: 'Technology',
    highlight: '5+ IIT-trained engineers',
    description:
      'Engineers behind the QR-to-WhatsApp kit chat, expiry tracking and the stock records that feed every compliance report.',
    icon: Cpu,
  },
  {
    id: 'operations',
    title: 'Operations',
    highlight: 'North Zone warehouse',
    description:
      'Our warehouse near the UP border runs the supply chain and inventory systems that every scheduled and on-demand refill comes from.',
    icon: Warehouse,
  },
  {
    id: 'business',
    title: 'Business',
    highlight: 'B2B institutional sales',
    description:
      'A sales team that works with institutions: schools and colleges, offices, factories, construction sites and residential societies.',
    icon: BriefcaseBusiness,
  },
]

export const qualityCheck: QualityCheck = {
  title: 'Checked before it leaves us',
  description: 'Every kit is assembled and checked against its contents list before dispatch.',
  steps: ['Assembled', 'Checked against the contents list', 'Dispatched'],
}
