import { describe, expect, it } from 'vitest'

import { siteConfig } from '@/config/site'

import { mailtoHref, telHref, whatsappHref } from './contact'

describe('contact link builders', () => {
  it('builds a wa.me link with digits only and the shared starting message', () => {
    const href = whatsappHref('partner', '+91 98765-43210')
    expect(href.startsWith('https://wa.me/919876543210?text=')).toBe(true)
    expect(new URL(href).searchParams.get('text')).toBe('KIT-HOME01')
    expect(siteConfig.contact.whatsappStartMessage).toBe('KIT-HOME01')
  })

  it('builds a mailto link whose spaces are %20, not +', () => {
    const href = mailtoHref('investor', 'team@example.com')
    expect(href.startsWith('mailto:team@example.com?')).toBe(true)
    expect(href).not.toContain('+')
    expect(decodeURIComponent(href)).toContain('subject=Investor enquiry')
  })

  it('strips formatting from phone numbers but keeps the leading plus', () => {
    expect(telHref('+91 00000 00000')).toBe('tel:+910000000000')
  })
})
