import { Mail, MessageCircle } from 'lucide-react'

import type { ContactQuickLinks } from '../types'

const pillLink =
  'inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-medium text-white ring-1 ring-white/20 hover:bg-white/15 focus-visible:outline-white'

interface ContactQuickLinkListProps {
  quickLinks: ContactQuickLinks
}

/** WhatsApp and email shortcuts for partners, sales candidates and investors. */
export function ContactQuickLinkList({ quickLinks }: ContactQuickLinkListProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold tracking-wide text-brand-200 uppercase">
        {quickLinks.title}
      </h3>
      <ul className="mt-3 divide-y divide-white/10 rounded-3xl bg-white/5 ring-1 ring-white/12">
        {quickLinks.items.map((item) => (
          <li
            key={item.intent}
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
          >
            <div className="min-w-0">
              <p className="font-semibold text-white">{item.title}</p>
              <p className="text-sm text-white/75">{item.description}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <a
                href={item.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={pillLink}
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                WhatsApp <span className="sr-only">({item.title} enquiry, opens in a new tab)</span>
              </a>
              <a href={item.mailtoHref} className={pillLink}>
                <Mail aria-hidden="true" className="size-4" />
                Email <span className="sr-only">({item.title} enquiry)</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
