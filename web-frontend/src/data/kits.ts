import {
  BriefcaseBusiness,
  Building2,
  CalendarSync,
  Factory,
  HardHat,
  QrCode,
  School,
} from 'lucide-react'

import { legalSources } from '@/data/legalSources'
import { whatsappHref } from '@/lib/contact'
import type {
  ContentsListPanelCopy,
  KitPricingCopy,
  KitSharedFeature,
  KitTier,
  KitsIntro,
  SmartQrCopy,
} from '@/features/kits/types'

/**
 * Kits (PRD FR-P1/P2). Founder to confirm before launch:
 * - Whether indicative prices are public at all (toggle below). When false, cards show
 *   "Price on request".
 * - The price bands and that they are per kit.
 * - The category-level highlights per kit. Exact lists are configured after a site assessment.
 *
 * DUMMY DATA: the Construction Site Kit and Residential Society Kit (names, prices and
 * contents) are placeholders until real details are supplied.
 */
export const showIndicativePrices = true

export const kitsIntro: KitsIntro = {
  eyebrow: 'Kits',
  title: 'The right kit for every site',
  description:
    'Every kit is matched to your headcount, risk level and locations, then kept stocked, in date and on record through scheduled refill visits.',
}

export const kitTiers: readonly KitTier[] = [
  {
    id: 'basic',
    tag: 'Schools',
    name: 'Basic School Kit',
    suitedFor: 'For schools, colleges and startups',
    icon: School,
    priceBand: { min: 2000, max: 4000 },
    highlights: [
      'Wound care: dressings, plasters and bandages',
      'Burn dressings for minor burns',
      'Antiseptic, cotton and saline wash',
      'Scissors, tweezers and disposable gloves',
      'OTC essentials such as ORS',
    ],
  },
  {
    id: 'standard',
    tag: 'Offices',
    name: 'Standard Workplace Kit',
    suitedFor: 'For offices and small factories',
    icon: BriefcaseBusiness,
    priceBand: { min: 4000, max: 7000 },
    highlights: [
      'Wound care in a full range of dressing sizes',
      'Sterile burn dressings',
      'Antiseptics, cotton and saline wash',
      'Instruments and PPE: scissors, tweezers, gloves',
      'OTC essentials: ORS, analgesic and antacid strips',
    ],
  },
  {
    id: 'industrial',
    tag: 'Factories',
    name: 'Industrial / Premium Kit',
    suitedFor: 'For factories and large plants',
    icon: Factory,
    priceBand: { min: 7000, max: 10000 },
    highlights: [
      'Wound care and large burn dressings',
      'Splints and crepe bandages for sprains and suspected fractures',
      'Eye wash and sterile eye pads',
      'Resuscitation aid, such as an ambu bag',
      'Antiseptics, instruments and PPE',
    ],
  },
  {
    id: 'construction',
    tag: 'Sites',
    name: 'Construction Site Kit',
    suitedFor: 'For construction and project sites',
    icon: HardHat,
    priceBand: { min: 8000, max: 12000 },
    highlights: [
      'Heavy-duty dressings and trauma pads',
      'Splints and triangular bandages',
      'Eye wash for dust and debris',
      'Burn gel and burn dressings',
      'Weatherproof, wall-mountable case',
    ],
  },
  {
    id: 'society',
    tag: 'Societies',
    name: 'Residential Society Kit',
    suitedFor: 'For housing societies and gated communities',
    icon: Building2,
    priceBand: { min: 3000, max: 5000 },
    highlights: [
      'Everyday wound care and plasters',
      'Cold pack and crepe bandages for sprains',
      'Antiseptic, cotton and saline wash',
      'Thermometer and disposable gloves',
      'OTC essentials such as ORS',
    ],
  },
]

export const kitPricing: KitPricingCopy = {
  label: 'Indicative range',
  unit: 'per kit',
  onRequest: 'Price on request',
  note: 'Indicative ranges only. The final price depends on headcount, risk level, number of locations and refill plan, and is confirmed in a written quote. Exact contents are configured after a site assessment.',
  noteWhenHidden:
    'Pricing depends on headcount, risk level, number of locations and refill plan, and is confirmed in a written quote. Exact contents are configured after a site assessment.',
}

/** Shown on every tier card. */
export const kitSharedFeatures: readonly KitSharedFeature[] = [
  { id: 'qr', label: 'QR-linked Smart Kit', icon: QrCode },
  { id: 'refill', label: 'Refill plan: 3–4 visits a year', icon: CalendarSync },
]

export const kitsCta = {
  label: 'Request a quote',
  href: whatsappHref('quote'),
} as const

/** OSH (Central) Rules, 2026, Annexure I: illustrative contents of a first-aid box (17 items). */
export const oshContentsList: ContentsListPanelCopy = {
  title: 'Built around the OSH Rules 2026 contents list',
  description:
    'Annexure I of the Occupational Safety, Health and Working Conditions (Central) Rules, 2026 gives an illustrative list of what a first-aid box should contain. Our workplace and industrial kits are configured to this list and to the rules that apply in your state.',
  items: [
    'Small, medium and large sterilised dressing pads',
    'Large sterilised burn dressing pads',
    'Packets of sterilised cotton',
    'Cetrimide solution (1–3%) or a suitable antiseptic (10% povidone-iodine)',
    'Scissors, tweezers, tourniquet and disposable gloves',
    'Adhesive tapes and adhesive bandage tape of different sizes',
    'Elastic crepe bandages of different sizes',
    'Sterilised eye pads',
    'Analgesic (paracetamol 650 mg) and antacid strips, ORS sachets',
    'Pain-relief / analgesic spray',
    'Polythene wash bottles (normal saline or distilled water)',
    'Roller bandages of different sizes',
    'Splints',
    'Resuscitation equipment such as an ambu bag',
    'Tablets such as aspirin, isosorbide dinitrate',
    'Anti-allergic medicine, eye drops',
    'A first-aid leaflet with emergency contact numbers of nearby hospitals',
  ],
  mobilePreviewCount: 6,
  note: 'The list is illustrative. The central rules cover central-sphere establishments; most private workplaces follow the rules their state notifies, so we confirm the exact contents for your site.',
  dutyNote:
    'Rule 54 also asks for a certified first-aider in charge of each box in every shift, and at least 33% of workers trained in first aid. Training stays with the employer.',
  sources: [legalSources.oshCentralRules],
}

export const smartQrKit: SmartQrCopy = {
  title: 'Smart QR Kit',
  description:
    'Every kit carries a QR sticker. Scanning it opens the kit in a WhatsApp chat, now running in pilot, where anyone on site can:',
  steps: [
    'See what is in the kit and how to use each item',
    'Mark the items you used',
    'Request a refill from the kit itself',
  ],
  tagline: 'Scan the kit. Message us on WhatsApp. The refill is on its way.',
  caption: 'Illustrative',
}
