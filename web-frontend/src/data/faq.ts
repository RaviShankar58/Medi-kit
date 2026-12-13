import { sectionIds } from '@/config/site'
import { responseTime } from '@/data/contact'
import { legalSources } from '@/data/legalSources'
import { partnerOffer, salesOffer } from '@/data/workWithUs'
import type { FaqGroup, FaqIntro, FaqNudge, FaqRelatedLink } from '@/features/faq/types'
import type { FaqItem, SourceRef } from '@/types/content'

/**
 * Frequently asked questions. `faqs` also feeds the FAQPage JSON-LD, so answers are plain text:
 * no markup or links (paragraphs separated by a blank line). Links and citations shown under an
 * answer live in `faqRelatedLinks` and `faqSources`, keyed by question id.
 */

export const faqIntro: FaqIntro = {
  eyebrow: 'FAQ',
  title: 'Questions we are asked most',
  description:
    'Plain answers about refills, pricing, compliance and how the service works, followed by questions from partners, sales candidates and investors.',
}

const buyerFaqs: readonly FaqItem[] = [
  {
    id: 'refill-frequency',
    question: 'How often are kits refilled?',
    answer:
      'We visit 3–4 times a year on a schedule to restock each kit and replace anything that is close to expiry.\n\nIf something runs out between visits, scan the QR code on the kit or message us on WhatsApp to request an on-demand refill.',
  },
  {
    id: 'refill-charges',
    question: 'What do we pay for at a refill?',
    answer:
      'Only the medicines and items that were used. You do not buy a new box each time, and every item has a listed price that you can see in the kit’s WhatsApp chat.',
  },
  {
    id: 'expiry-alerts',
    question: 'How do expiry alerts work?',
    answer:
      'We track the expiry date of every item we put in your kit. You get an alert 30–60 days before an item expires, and a low-stock alert when something runs low.\n\nExpiring items are replaced before they become a liability.',
  },
  {
    id: 'qr-code',
    question: 'What does the QR code on the kit do?',
    answer:
      'Scanning it opens a WhatsApp chat for that kit. Anyone on site can see what the kit contains and how to use each item, mark items as used and request a refill.\n\nItems can be ordered at the listed price with cash on delivery, and the restock is confirmed in the same chat when it arrives. The kit chat is currently running as a pilot.',
  },
  {
    id: 'laws',
    question: 'Which laws apply to us?',
    answer:
      'It depends on your sector and state. Factories and construction sites fall under section 24 of the Occupational Safety, Health and Working Conditions Code, 2020 and the rules made under it. For schools, the Ministry of Education’s Guidelines on School Safety and Security (2021) say every school should have a first-aid kit, and in 2024 the Supreme Court directed States and Union Territories to implement them. Offices may be covered by your state’s Shops and Establishments Act.\n\nFor residential societies there is no general legal mandate; keeping a stocked kit is a matter of duty of care and good practice. The Industries section explains each sector in more detail.\n\nA kit and its records do not replace people. Where the rules require trained first-aiders, providing them remains your responsibility. Our reports are a record of the service; BasicKit does not certify that you comply with the law.',
  },
  {
    id: 'invoice',
    question: 'Who issues the invoice?',
    answer:
      'Our licensed partner, who holds a drug licence, issues a GST invoice for kit sales and refills. BasicKit runs the service around it: sales, logistics, client management and refill visits.',
  },
  {
    id: 'online-medicines',
    question: 'Do you sell medicines online?',
    answer:
      'No. We do not sell medicines online. Kits and refills are supplied as part of our first-aid service and invoiced by our licensed partner.',
  },
  {
    id: 'sample-report',
    question: 'Can we see a sample compliance report?',
    answer:
      'Yes, on request. Ask us on WhatsApp or by email and we will share a sample of the quarterly report you can show a labour inspector.',
  },
  {
    id: 'service-area',
    question: 'Which areas do you serve?',
    answer:
      'We currently operate from our North Zone warehouse near the UP border. Tell us your city and we will confirm whether we can serve your locations.',
  },
]

const collaboratorFaqs: readonly FaqItem[] = [
  {
    id: 'partner-role',
    question: 'I hold a drug licence. What would a partnership involve?',
    answer:
      'You issue invoices for kit sales and refills under your licence. BasicKit handles sales, marketing, technology, logistics, client management and refill operations.\n\nWe start with a pilot under a written agreement: Phase 1 covers the first 100 kits over 6 months, after which the agreement resets for Phase 2.',
  },
  {
    id: 'sales-commission',
    question: 'How does the sales team earn, and what support is there?',
    answer:
      'You earn commission on first sales and recurring commission on refills from the clients you bring in. We provide leads, training, marketing material and operations backup.\n\nCommission and pay details are shared after an introductory call.',
  },
  {
    id: 'investor-deck',
    question: 'How can investors learn more?',
    answer:
      'Request the investor deck on WhatsApp or by email. The market and business model sections on this page summarise how one installed kit leads to years of scheduled refill visits.',
  },
]

/** All questions in display order; used for the FAQPage JSON-LD. */
export const faqs: readonly FaqItem[] = [...buyerFaqs, ...collaboratorFaqs]

export const faqGroups: readonly FaqGroup[] = [
  { id: 'buyers', title: 'For buyers', items: buyerFaqs },
  { id: 'collaborators', title: 'For partners, sales and investors', items: collaboratorFaqs },
]

/** Citations shown under answers that make a legal claim. */
export const faqSources: Readonly<Partial<Record<string, readonly SourceRef[]>>> = {
  laws: [
    legalSources.oshCode,
    legalSources.schoolSafety,
    legalSources.supremeCourtSchoolSafety,
    { label: 'State Shops and Establishments Acts' },
  ],
}

export const faqRelatedLinks: Readonly<Partial<Record<string, FaqRelatedLink>>> = {
  laws: { label: 'Rules by industry', href: `#${sectionIds.industries}` },
  'partner-role': { label: 'How the partnership works', href: `#${partnerOffer.anchorId}` },
  'sales-commission': { label: 'Sales team details', href: `#${salesOffer.anchorId}` },
  'investor-deck': { label: 'The market', href: `#${sectionIds.market}` },
}

export const faqNudge: FaqNudge = {
  title: 'Still have a question?',
  description: `Message us on WhatsApp or send an email. ${responseTime}`,
  whatsappLabel: 'Ask on WhatsApp',
  emailLabel: 'Email your question',
}
