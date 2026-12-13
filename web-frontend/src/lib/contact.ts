import { siteConfig } from '@/config/site'
import type { EnquiryIntent } from '@/types/content'

/**
 * Builders for contact links. There is no backend yet, so every "get in touch" action
 * hands off to WhatsApp, email or the phone dialler with a pre-filled message. Nothing
 * is stored by this website.
 */

const intentCopy: Record<EnquiryIntent, { subject: string; message: string }> = {
  quote: {
    subject: 'Quote request: first-aid kits',
    message:
      "Hi BasicKit, I'd like a quote for first-aid kits.\nOrganisation:\nCity:\nApprox. people on site:\nNumber of locations:",
  },
  partner: {
    subject: 'Licensed partner enquiry',
    message:
      "Hi BasicKit, I hold a drug licence and I'm interested in partnering with you.\nFirm name:\nLicence type:\nState / city:",
  },
  sales: {
    subject: 'Sales team application',
    message:
      "Hi BasicKit, I'm interested in joining your sales team.\nName:\nCity:\nPreferred track (Commission agent / In-house):\nExperience:",
  },
  investor: {
    subject: 'Investor enquiry',
    message: "Hi BasicKit, I'd like to learn more about investing in BasicKit.\nName:\nFirm:",
  },
  general: {
    subject: 'Enquiry from the website',
    message: 'Hi BasicKit, ',
  },
}

/**
 * Every WhatsApp chat starts with the same message (`siteConfig.contact.whatsappStartMessage`),
 * so `intent` does not change the link today; it still sets the email subject and body.
 */
export function whatsappHref(
  _intent: EnquiryIntent,
  number: string = siteConfig.contact.whatsapp,
): string {
  const digits = number.replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(siteConfig.contact.whatsappStartMessage)}`
}

export function mailtoHref(
  intent: EnquiryIntent,
  email: string = siteConfig.contact.email,
): string {
  const { subject, message } = intentCopy[intent]
  const params = new URLSearchParams({ subject, body: message })
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${email}?${params.toString().replace(/\+/g, '%20')}`
}

export function telHref(phone: string = siteConfig.contact.phone): string {
  const cleaned = phone.replace(/[^\d+]/g, '')
  return `tel:${cleaned}`
}
