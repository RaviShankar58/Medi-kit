/**
 * Public, browser-safe site configuration. Everything here ships in the bundle.
 *
 * PLACEHOLDER CONTACT DETAILS: the phone number and email below are placeholders
 * until the founder supplies real ones (PRD Q7/Q9). Replace them before any public
 * launch. The WhatsApp number is real. Fields set to `null` are hidden in the UI.
 */
export const siteConfig = {
  name: 'BasicKit',
  legalName: null as string | null,
  tagline: 'Kits that stay ready, compliant and stocked.',
  description:
    'BasicKit supplies first-aid kits to Indian schools, offices, factories, construction sites and residential societies, then keeps them stocked and inspection-ready with scheduled refills, expiry alerts and compliance reports.',
  contact: {
    /** Display format. */
    phone: '+91 00000 00000',
    /** Digits only, with country code, for wa.me links. */
    whatsapp: '918081555690',
    /** Pre-filled text of every WhatsApp chat the site opens, whatever the enquiry. */
    whatsappStartMessage: 'KIT-HOME01',
    email: 'hello@example.com',
    address: null as string | null,
    hours: 'Mon–Sat, 9:30 am – 6:30 pm IST',
  },
  legal: {
    gstin: null as string | null,
  },
  region: 'India',
} as const

export const sectionIds = {
  hero: 'top',
  problem: 'problem',
  howItWorks: 'how-it-works',
  kits: 'kits',
  services: 'services',
  industries: 'industries',
  platform: 'platform',
  market: 'investors',
  businessModel: 'business-model',
  team: 'team',
  workWithUs: 'work-with-us',
  faq: 'faq',
  contact: 'contact',
} as const

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds]

export interface NavItem {
  id: SectionId
  label: string
}

export const primaryNav: readonly NavItem[] = [
  { id: sectionIds.problem, label: 'Why it matters' },
  { id: sectionIds.howItWorks, label: 'How it works' },
  { id: sectionIds.kits, label: 'Kits' },
  { id: sectionIds.team, label: 'Who we are' },
  // TEMPORARILY REMOVED (2026-12-13): kept, commented out, until the code is on GitHub; then delete.
  // { id: sectionIds.industries, label: 'Industries' },
  // { id: sectionIds.platform, label: 'Platform' },
  // { id: sectionIds.market, label: 'Investors' },
  // { id: sectionIds.workWithUs, label: 'Work with us' },
]
