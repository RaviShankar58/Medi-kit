import { Mail, MessageCircle, Phone } from 'lucide-react'

import { Aurora } from '@/components/shared/Aurora'
import { Logo } from '@/components/shared/Logo'
import { sectionIds, siteConfig } from '@/config/site'
import { mailtoHref, telHref, whatsappHref } from '@/lib/contact'

const footerLinks = [
  {
    heading: 'Product',
    links: [
      { label: 'Why it matters', href: `#${sectionIds.problem}` },
      { label: 'How refills work', href: `#${sectionIds.howItWorks}` },
      { label: 'Kits', href: `#${sectionIds.kits}` },
      // TEMPORARILY REMOVED (2026-12-13): kept, commented out, until the code is on GitHub; then delete.
      // { label: 'Services', href: `#${sectionIds.services}` },
      // { label: 'Industries', href: `#${sectionIds.industries}` },
      // { label: 'Smart QR platform', href: `#${sectionIds.platform}` },
    ],
  },
  {
    heading: 'Company',
    links: [{ label: 'Who we are', href: `#${sectionIds.team}` }],
  },
] as const

export function SiteFooter() {
  const { contact, legal, legalName, name } = siteConfig
  return (
    <footer className="relative isolate overflow-hidden bg-brand-950 text-white">
      <Aurora tone="green" className="-top-40 -left-32 size-[36rem] opacity-30" />
      <Aurora tone="teal" className="-right-40 -bottom-48 size-[40rem] opacity-20" />
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:py-20">
        <div className="flex flex-col gap-4">
          <Logo tone="inverted" />
          <p className="max-w-xs text-sm leading-relaxed text-white/70">
            {siteConfig.tagline} First-aid kits, scheduled refills and compliance records for Indian
            institutions.
          </p>
        </div>

        {footerLinks.map((group) => (
          <nav key={group.heading} aria-label={group.heading}>
            <h2 className="text-sm font-semibold text-white">{group.heading}</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {group.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="text-sm font-semibold text-white">Contact</h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-white/70">
            <li>
              <a
                href={whatsappHref('general')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <MessageCircle aria-hidden="true" className="size-4" /> WhatsApp
              </a>
            </li>
            <li>
              <a
                href={telHref()}
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Phone aria-hidden="true" className="size-4" /> {contact.phone}
              </a>
            </li>
            <li>
              <a
                href={mailtoHref('general')}
                className="inline-flex items-center gap-2 break-all transition-colors hover:text-white"
              >
                <Mail aria-hidden="true" className="size-4 shrink-0" /> {contact.email}
              </a>
            </li>
            {contact.address ? <li>{contact.address}</li> : null}
            <li className="text-white/55">{contact.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {legalName ?? name}.
            All rights reserved.
            {legal.gstin ? ` GSTIN ${legal.gstin}.` : null}
          </p>
          <p>
            Kit contents and prices shown are indicative. Final scope is confirmed in a written
            quote.
          </p>
        </div>
      </div>
    </footer>
  )
}
