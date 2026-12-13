import { siteConfig } from '@/config/site'
// TEMPORARILY REMOVED (2026-12-13): kept, commented out, until the code is on GitHub; then delete.
// import { faqs } from '@/data/faq'
import type { FaqItem } from '@/types/content'

type JsonLd = Record<string, unknown>

function buildOrganization(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.legalName ?? siteConfig.name,
    description: siteConfig.description,
    areaServed: 'IN',
    email: siteConfig.contact.email,
  }
}

/** FAQPage from the same plain-text answers the FAQ section renders, so the two cannot drift. */
export function buildFaqPage(items: readonly FaqItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

/**
 * schema.org JSON-LD injected into the prerendered HTML (PRD §12). FAQPage is left out while the
 * FAQ section is off the page: search engines only accept FAQ markup for questions shown on it.
 */
export function buildStructuredData(): JsonLd[] {
  return [buildOrganization()]
  // Restore with the FAQ section:
  // return faqs.length > 0 ? [buildOrganization(), buildFaqPage(faqs)] : [buildOrganization()]
}
