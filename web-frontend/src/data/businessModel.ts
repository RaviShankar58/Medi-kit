import {
  BriefcaseBusiness,
  Database,
  Handshake,
  MessageCircle,
  Network,
  Repeat,
} from 'lucide-react'

import type {
  BusinessModelIntro,
  BusinessPointList,
  InvestorCtaContent,
  RecurringLoopContent,
  RoadmapContent,
} from '@/features/business-model/types'

/**
 * Business model for investors and partners. By design there are NO revenue figures,
 * projections, valuations or agent/partner earnings here (founder approval pending).
 * The roadmap follows the website PRD and carries no dates.
 */
export const businessModelIntro: BusinessModelIntro = {
  eyebrow: 'Business model',
  title: 'One install, years of scheduled visits',
  description:
    'First aid as a recurring service. Each kit we install brings scheduled refills, on-demand orders and a compliance report every quarter.',
}

export const recurringLoop: RecurringLoopContent = {
  title: 'The recurring loop',
  description:
    'A kit is not a one-off sale. It starts a cycle that repeats for as long as the client stays with us.',
  hubValue: '3–4',
  hubLabel: 'scheduled refill visits a year, per kit',
  steps: [
    {
      id: 'install',
      title: 'Kit install',
      description:
        'A kit is installed once at a site, with a QR code that links it to its own record.',
    },
    {
      id: 'refills',
      title: 'Scheduled and on-demand refills',
      description:
        '3–4 scheduled refill visits a year, plus refills on demand. Each one is a new order.',
    },
    {
      id: 'pay-per-use',
      title: 'Pay-per-use medicines',
      description:
        'Clients pay for the medicines and items they use, not for a box that sits on the wall.',
    },
    {
      id: 'reports',
      title: 'Quarterly compliance reports',
      description:
        'A record each quarter that the client can show inspectors, which makes renewal the natural next step.',
    },
  ],
  repeatNote: 'Each renewal starts the cycle again.',
}

export const goToMarket: BusinessPointList = {
  title: 'Go-to-market',
  points: [
    {
      id: 'sales',
      title: 'Institutional sales',
      description:
        'Commission agents and in-house hires sell to schools and colleges, offices, factories, construction sites and residential societies.',
      icon: BriefcaseBusiness,
    },
    {
      id: 'partners',
      title: 'Licensed partners',
      description:
        'Drug-licence holders invoice under their licence. BasicKit runs sales, marketing, technology, logistics and refill operations.',
      icon: Handshake,
    },
    {
      id: 'whatsapp',
      title: 'WhatsApp as the customer channel',
      description:
        'Clients scan, order, track and confirm refills on WhatsApp, with no app to install.',
      icon: MessageCircle,
    },
  ],
}

export const whyItCompounds: BusinessPointList = {
  title: 'Why it compounds',
  points: [
    {
      id: 'demand',
      title: 'Each site adds recurring demand',
      description: 'Every installed kit brings its own scheduled refills and on-demand orders.',
      icon: Repeat,
    },
    {
      id: 'data',
      title: 'The kit register builds data',
      description: 'Batch- and expiry-level records for every kit, item and site.',
      icon: Database,
    },
    {
      id: 'expansion',
      title: 'Accounts grow across sites',
      description: 'Multi-site institutions add sites within one account.',
      icon: Network,
    },
  ],
}

export const roadmap: RoadmapContent = {
  title: 'Roadmap',
  description: 'Three phases, in order. Phase 1 is under way.',
  phases: [
    {
      id: 'phase-1',
      label: 'Phase 1',
      title: 'Now',
      status: 'in-progress',
      statusLabel: 'In progress',
      items: [
        { title: 'Public website' },
        { title: 'Lead capture' },
        { title: 'WhatsApp kit pilot' },
      ],
    },
    {
      id: 'phase-2',
      label: 'Phase 2',
      title: 'Portals for clients, agents and partners',
      status: 'planned',
      statusLabel: 'Next',
      items: [
        {
          title: 'Client portal',
          detail: 'kit register, alerts, refill requests, compliance report downloads and invoices',
        },
        { title: 'Agent portal', detail: 'leads and a commission dashboard' },
        { title: 'Partner portal', detail: 'invoice and inventory view' },
      ],
    },
    {
      id: 'phase-3',
      label: 'Phase 3',
      title: 'Subscriptions and scale',
      status: 'planned',
      statusLabel: 'Later',
      items: [
        { title: 'Subscription plans with online payment' },
        { title: 'Smart QR and IoT kits' },
        { title: 'Government tender readiness' },
        { title: 'Medical consumables catalogue' },
        { title: 'Multi-state and multi-language expansion' },
      ],
    },
  ],
}

export const investorCta: InvestorCtaContent = {
  title: 'Request the investor deck',
  description:
    'Tell us a little about yourself and we will share the deck and answer your questions.',
  whatsappLabel: 'Request on WhatsApp',
  emailLabel: 'Request by email',
  teamLabel: 'Meet the team',
}
