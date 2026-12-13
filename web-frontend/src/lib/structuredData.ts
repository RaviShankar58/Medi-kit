import { siteConfig } from '@/config/site'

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

/** schema.org JSON-LD injected into the prerendered HTML (PRD §12). */
export function buildStructuredData(): JsonLd[] {
  return [buildOrganization()]
}
