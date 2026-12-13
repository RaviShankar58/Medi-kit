import { Clock, Mail, MessageCircle, Phone, Reply } from 'lucide-react'

import { siteConfig } from '@/config/site'
import type {
  ContactChannel,
  ContactDetail,
  ContactIntro,
  ContactQuickLinks,
} from '@/features/contact/types'
import { mailtoHref, telHref, whatsappHref } from '@/lib/contact'

/**
 * Final call to action. There is no backend: every action opens WhatsApp, the phone dialler or
 * the visitor's email app with a pre-filled message. Phone, WhatsApp number and email come from
 * `siteConfig.contact` and are placeholders until the founder supplies real ones.
 */

export const contactIntro: ContactIntro = {
  eyebrow: 'Get a quote',
  title: 'Talk to us about kits for your site',
  description:
    'Tell us your organisation, city and roughly how many people are on site. We will suggest the right kits and refill plan, and send you a written quote.',
}

/** Founder to confirm before launch. */
export const responseTime = 'We aim to reply within one working day.'

export const contactDetails: readonly ContactDetail[] = [
  { id: 'hours', label: 'Working hours', value: siteConfig.contact.hours, icon: Clock },
  { id: 'response', label: 'Response time', value: responseTime, icon: Reply },
]

export const noFormNote =
  'There is no form to fill in. Each option opens WhatsApp, your phone or your email app with a message you can edit before sending.'

export const contactChannels: readonly ContactChannel[] = [
  {
    id: 'whatsapp',
    title: 'WhatsApp us',
    description: 'The quickest way to a quote. Opens a chat with us, ready to send.',
    detail: 'Opens WhatsApp',
    href: whatsappHref('quote'),
    external: true,
    icon: MessageCircle,
    primary: true,
  },
  {
    id: 'call',
    title: 'Call us',
    description: 'Speak to our team during working hours.',
    detail: siteConfig.contact.phone,
    href: telHref(),
    external: false,
    icon: Phone,
  },
  {
    id: 'email',
    title: 'Email us',
    description: 'Useful for several locations, or when you need a quote in writing for approval.',
    detail: siteConfig.contact.email,
    href: mailtoHref('quote'),
    external: false,
    icon: Mail,
  },
]

export const contactQuickLinks: ContactQuickLinks = {
  title: 'Not buying kits?',
  items: [
    {
      intent: 'partner',
      title: 'Licensed partners',
      description: 'Hold a drug licence? Service kits in your city with us.',
      whatsappHref: whatsappHref('partner'),
      mailtoHref: mailtoHref('partner'),
    },
    {
      intent: 'sales',
      title: 'Sales team',
      description: 'Commission agent or in-house roles.',
      whatsappHref: whatsappHref('sales'),
      mailtoHref: mailtoHref('sales'),
    },
    {
      intent: 'investor',
      title: 'Investors',
      description: 'Request the investor deck.',
      whatsappHref: whatsappHref('investor'),
      mailtoHref: mailtoHref('investor'),
    },
  ],
}
