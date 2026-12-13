import {
  BookOpen,
  Boxes,
  Factory,
  GraduationCap,
  HardHat,
  School,
  Search,
  UserCheck,
} from 'lucide-react'

import type {
  MarketFact,
  MarketIntro,
  MarketStat,
  RegulationContent,
} from '@/features/market/types'
import { legalSources } from '@/data/legalSources'
import type { SourceRef } from '@/types/content'

/**
 * "Why now" for investors. Use ONLY verified, sourced figures here. The market-size figures in
 * the founder deck (India, refill and global market values) were found wrong or unverifiable
 * and must not be added back. Every stat and legal claim renders a SourceNote.
 */

const sources = {
  asi: {
    label: 'MoSPI, Annual Survey of Industries 2024-25',
    url: 'https://mospi.gov.in/uploads/latestReleases/latest_release_1790768522303_b1ee6ba9-c9d3-481a-b30e-45a24c7f3729_PIB_Note_ASI_2024-25_English.pdf',
    year: '2026',
  },
  ilo: {
    label: 'International Labour Organization',
    url: 'https://www.ilo.org/resource/news/creating-opportunities-women-construction-india-call-action',
    year: '2025',
  },
  udise: { label: 'UDISE+ 2024-25, Ministry of Education', year: '2024-25' },
  oshCode: legalSources.oshCode,
  oshRules: legalSources.oshCentralRules,
  schoolSafety: legalSources.schoolSafety,
  supremeCourt: legalSources.supremeCourtSchoolSafety,
  supplierReview: { label: 'BasicKit review of Indian first-aid suppliers', year: 'Nov 2026' },
} as const satisfies Record<string, SourceRef>

export const marketIntro: MarketIntro = {
  eyebrow: 'For investors',
  title: 'Why now',
  description:
    'Lakhs of factories, crores of construction workers, and a new labour code that spells out first-aid duties at work. Each figure below cites its source.',
}

export const marketStats: readonly MarketStat[] = [
  {
    id: 'factories',
    value: '2.67',
    unit: 'lakh',
    equivalent: '2,66,931',
    label: 'factories in India in 2024-25, covered by the Annual Survey of Industries',
    icon: Factory,
    sources: [sources.asi],
  },
  {
    id: 'construction',
    approximate: true,
    value: '7',
    unit: 'crore',
    equivalent: 'about 71 million',
    label: 'people work in construction in India',
    icon: HardHat,
    sources: [sources.ilo],
  },
  {
    id: 'up-schools',
    approximate: true,
    value: '1.37',
    unit: 'lakh',
    equivalent: 'about 137,000',
    label: 'government schools in Uttar Pradesh alone',
    icon: School,
    sources: [sources.udise],
  },
]

export const marketRegulation: RegulationContent = {
  eyebrow: 'The regulatory shift',
  title: 'One labour code, with specific first-aid rules',
  summary:
    'The Occupational Safety, Health and Working Conditions Code, 2020 (OSH Code) came into force on 21 November 2025. It replaces the Factories Act, 1948 and the Building and Other Construction Workers Act, 1996, among other laws.',
  requirementsIntro:
    'For factories, construction work and the other workplaces listed in Rule 54, the OSH (Central) Rules, 2026 require:',
  requirements: [
    {
      id: 'boxes',
      text: 'At least one first-aid box in every department or section, and more where it has over 200 employees',
      icon: Boxes,
    },
    {
      id: 'first-aider',
      text: 'A certified first-aider in charge of each box, in every shift',
      icon: UserCheck,
    },
    {
      id: 'training',
      text: 'At least 33% of workers trained in first aid, with a refresher every 3 years',
      icon: GraduationCap,
    },
  ],
  dutyNote:
    'BasicKit keeps the boxes stocked, in date and on record. Training workers and appointing first-aiders remain the employer’s duty.',
  timelineLabel: 'Regulation timeline',
  milestones: [
    {
      id: 'passed',
      date: '2020',
      title: 'OSH Code passed',
      description: 'Parliament passes the Occupational Safety, Health and Working Conditions Code.',
    },
    {
      id: 'in-force',
      date: '21 Nov 2025',
      title: 'In force',
      description: 'It replaces the Factories Act, 1948 and the BOCW Act, 1996, among others.',
    },
    {
      id: 'rules',
      date: 'May 2026',
      title: 'Central Rules',
      description:
        'The OSH (Central) Rules, 2026 set out first-aid boxes, first-aiders and training.',
    },
  ],
  sources: [sources.oshCode, sources.oshRules],
}

export const marketFacts: readonly MarketFact[] = [
  {
    id: 'schools',
    title: 'Schools are expected to keep a first-aid kit',
    body: 'In 2024 the Supreme Court directed States and Union Territories to implement the Ministry of Education’s School Safety and Security Guidelines, which say every school should have a first-aid kit.',
    icon: BookOpen,
    sources: [sources.schoolSafety, sources.supremeCourt],
  },
  {
    id: 'structure',
    title: 'Kits are sold once, not serviced',
    body: 'In our review of Indian suppliers, first-aid kits were sold as one-off products through marketplaces and distributors. We found no organised provider of a scheduled refill service.',
    icon: Search,
    tag: 'Our observation',
    sources: [sources.supplierReview],
  },
]
