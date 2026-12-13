import { Handshake, TrendingUp, UsersRound } from 'lucide-react'

import { sectionIds } from '@/config/site'
import { mailtoHref, whatsappHref } from '@/lib/contact'
import type {
  InvestorOffer,
  PartnerOffer,
  SalesOffer,
  WorkWithUsIntro,
} from '@/features/work-with-us/types'

/**
 * "Work with us": licensed partners (PRD FR-LP1–LP6), the sales team (PRD FR-A1–A7) and investors.
 * No money figures anywhere: partner terms, commission and earnings are shared after a call
 * (founder approval pending).
 */
export const workWithUsIntro: WorkWithUsIntro = {
  eyebrow: 'Work with us',
  title: 'Three ways to grow with BasicKit',
  description:
    'Hold the licence, sell the service or back the business. Each is explained separately below, so you can go straight to yours.',
  buyerPrompt: 'Buying kits for your organisation?',
  buyerLinkLabel: 'Get a quote instead',
}

export const partnerOffer: PartnerOffer = {
  anchorId: 'work-with-us-partners',
  label: 'Licensed partners',
  audience: 'For drug-licence holders',
  headline: 'Our execution + your licence = shared long-term growth',
  summary:
    'Hold a drug licence? Service kits in your city with us. You invoice under your licence; we run the work around it.',
  icon: Handshake,
  rolesTitle: 'Who does what',
  roles: [
    {
      who: 'Your role',
      items: ['Issue invoices for kit sales and refills under your drug licence'],
    },
    {
      who: 'What BasicKit handles',
      items: [
        'Sales',
        'Marketing',
        'Technology',
        'Logistics',
        'Client management',
        'Refill operations',
      ],
    },
  ],
  pilot: {
    title: 'Start with a pilot',
    phases: [
      { name: 'Phase 1', detail: 'The first 100 kits, over 6 months' },
      { name: 'Phase 2', detail: 'The agreement resets for the next phase' },
    ],
    note: 'Pilot terms are set out in a short MOU before Phase 1 starts.',
  },
  safeguards: {
    title: 'Safeguards for you',
    items: [
      'Bank-transfer proof and a full audit trail',
      'A written legal agreement',
      'Expiry tracking managed by BasicKit, with a quarterly dashboard review',
      'Monthly compliance reports',
    ],
  },
  nextSteps: {
    title: 'Next steps',
    items: [
      'Sign a 2-page pilot MOU',
      'Share licence documentation',
      'Dashboard onboarding',
      'First client together',
      'Scale and review',
    ],
  },
  contact: {
    whatsappHref: whatsappHref('partner'),
    mailtoHref: mailtoHref('partner'),
    whatsapp: { label: 'WhatsApp us', srSuffix: 'about becoming a licensed partner' },
    email: { label: 'Email us', srSuffix: 'about becoming a licensed partner' },
  },
}

export const salesOffer: SalesOffer = {
  anchorId: 'work-with-us-sales',
  label: 'Sales team',
  audience: 'For sales professionals',
  headline: 'Earn on every refill, not just the first sale',
  summary:
    'Sell a service that institutions keep using. Join as a commission agent or as an in-house hire.',
  icon: UsersRound,
  tracksTitle: 'Two ways to join',
  tracks: [
    {
      name: 'Commission agent',
      detail: 'Work independently and earn commission on the clients you bring in.',
    },
    {
      name: 'In-house hire',
      detail: 'Join the BasicKit sales team and grow with the company.',
    },
  ],
  benefits: {
    title: 'What you get',
    items: [
      'Recurring commission on refills as well as first sales',
      'Flexibility in how you plan your work',
      'A growth path from Sales Executive to Team Lead',
      'Full company support: leads, training, marketing material and operations backup',
    ],
  },
  timeline: {
    title: 'Your first weeks',
    steps: [
      { when: 'Week 1', what: 'Onboarding' },
      { when: 'Week 2', what: 'Training' },
      { when: 'Week 3 onwards', what: 'Independent selling' },
    ],
  },
  earningsNote: 'Commission and pay details are shared after an introductory call.',
  contact: {
    whatsappHref: whatsappHref('sales'),
    mailtoHref: mailtoHref('sales'),
    whatsapp: { label: 'WhatsApp us', srSuffix: 'about joining the sales team' },
    email: { label: 'Email us', srSuffix: 'about joining the sales team' },
  },
}

export const investorOffer: InvestorOffer = {
  anchorId: 'work-with-us-investors',
  label: 'Investors',
  audience: 'For investors',
  headline: 'One install, years of scheduled visits',
  summary:
    'First aid as a recurring service. Every kit we install is followed by scheduled refill visits, year after year.',
  icon: TrendingUp,
  model: {
    caption: 'Illustrative: one kit installed, then 3–4 scheduled refill visits each year.',
    years: ['Year 1', 'Year 2', 'Year 3+'],
    installLabel: 'Install',
    visitLabel: 'Scheduled refill visit',
    optionalVisitLabel: 'Fourth visit, where needed',
  },
  points: [
    '3–4 scheduled refill visits a year for every kit',
    'On-demand refills in between, requested from the kit’s QR code',
    'Clients pay for the items used at each refill',
  ],
  links: [
    { label: 'See the market opportunity', href: `#${sectionIds.market}` },
    { label: 'See the business model', href: `#${sectionIds.businessModel}` },
  ],
  contact: {
    whatsappHref: whatsappHref('investor'),
    mailtoHref: mailtoHref('investor'),
    whatsapp: { label: 'Request the investor deck', srSuffix: 'on WhatsApp' },
    email: { label: 'Request the deck by email' },
  },
}

export const audiencePanels = [partnerOffer, salesOffer, investorOffer] as const
