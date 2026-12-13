import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { siteConfig } from '@/config/site'
import { responseTime } from '@/data/contact'

import { ContactSection } from './ContactSection'

describe('ContactSection', () => {
  it('offers WhatsApp, call and email as links with pre-filled messages', () => {
    render(<ContactSection />)

    const whatsapp = screen.getByRole('link', { name: /^whatsapp us/i })
    expect(whatsapp.getAttribute('href')).toMatch(/^https:\/\/wa\.me\//)
    expect(whatsapp.getAttribute('href')).toContain('text=')
    expect(whatsapp).toHaveAttribute('target', '_blank')
    expect(whatsapp).toHaveAttribute('rel', 'noopener noreferrer')

    const email = screen.getByRole('link', { name: /^email us/i })
    expect(email.getAttribute('href')).toMatch(/^mailto:/)
    expect(email.getAttribute('href')).toContain('subject=')
    expect(email).not.toHaveAttribute('target')

    const call = screen.getByRole('link', { name: /^call us/i })
    expect(call.getAttribute('href')).toMatch(/^tel:\+?\d+$/)
    expect(call).not.toHaveAttribute('target')
  })

  it('shows hours, the response time and shortcuts for other enquiries', () => {
    render(<ContactSection />)

    expect(screen.getByText(siteConfig.contact.hours).tagName).toBe('DD')
    expect(screen.getByText(responseTime).tagName).toBe('DD')
    for (const name of [
      /licensed partners enquiry/i,
      /sales team enquiry/i,
      /investors enquiry/i,
    ]) {
      const links = screen.getAllByRole('link', { name })
      expect(links.map((link) => link.getAttribute('href')?.split(':')[0])).toEqual([
        'https',
        'mailto',
      ])
    }
  })

  it('is not a form', () => {
    const { container } = render(<ContactSection />)

    expect(container.querySelector('form')).toBeNull()
    expect(screen.queryByRole('textbox')).toBeNull()
  })
})
