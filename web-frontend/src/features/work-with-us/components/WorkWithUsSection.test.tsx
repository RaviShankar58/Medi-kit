import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { WorkWithUsSection } from './WorkWithUsSection'

const audiences = ['Licensed partners', 'Sales team', 'Investors'] as const

describe('WorkWithUsSection', () => {
  it('renders three separately labelled audience panels', () => {
    render(<WorkWithUsSection />)

    for (const name of audiences) {
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument()
      expect(screen.getByRole('article', { name })).toBeInTheDocument()
    }
  })

  it('links each audience to its own panel and gives buyers a way back to the quote', () => {
    render(<WorkWithUsSection />)

    const nav = screen.getByRole('navigation', { name: /ways to work with us/i })
    const hrefs = within(nav)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'))
    expect(hrefs).toEqual([
      '#work-with-us-partners',
      '#work-with-us-sales',
      '#work-with-us-investors',
    ])
    expect(screen.getByRole('link', { name: /get a quote instead/i }).getAttribute('href')).toMatch(
      /^https:\/\/wa\.me\//,
    )
  })

  it('uses WhatsApp and email hand-offs for each audience', () => {
    render(<WorkWithUsSection />)

    const partners = screen.getByRole('article', { name: 'Licensed partners' })
    const partnerWhatsApp = within(partners).getByRole('link', {
      name: /whatsapp us about becoming a licensed partner/i,
    })
    expect(partnerWhatsApp.getAttribute('href')).toMatch(/^https:\/\/wa\.me\//)
    expect(partnerWhatsApp).toHaveAttribute('rel', 'noopener noreferrer')
    const partnerEmail = within(partners).getByRole('link', {
      name: /email us about becoming a licensed partner/i,
    })
    expect(partnerEmail.getAttribute('href')).toMatch(/^mailto:/)
    expect(partnerEmail).not.toHaveAttribute('target')

    const sales = screen.getByRole('article', { name: 'Sales team' })
    expect(
      within(sales)
        .getByRole('link', { name: /whatsapp us about joining the sales team/i })
        .getAttribute('href'),
    ).toMatch(/^https:\/\/wa\.me\//)
    expect(
      within(sales)
        .getByRole('link', { name: /email us about joining the sales team/i })
        .getAttribute('href'),
    ).toMatch(/^mailto:/)

    const investors = screen.getByRole('article', { name: 'Investors' })
    expect(
      within(investors)
        .getByRole('link', { name: /request the investor deck/i })
        .getAttribute('href'),
    ).toMatch(/^https:\/\/wa\.me\//)
    expect(
      within(investors)
        .getByRole('link', { name: /request the deck by email/i })
        .getAttribute('href'),
    ).toMatch(/^mailto:/)
    expect(within(investors).getByRole('link', { name: /market/i })).toHaveAttribute(
      'href',
      '#investors',
    )
    expect(within(investors).getByRole('link', { name: /business model/i })).toHaveAttribute(
      'href',
      '#business-model',
    )
  })

  it('shows the partner next steps in order and no money figures', () => {
    const { container } = render(<WorkWithUsSection />)

    const partners = screen.getByRole('article', { name: 'Licensed partners' })
    expect(within(partners).getByText('Sign a 2-page pilot MOU')).toBeInTheDocument()
    expect(within(partners).getByText('The first 100 kits, over 6 months')).toBeInTheDocument()
    expect(container).not.toHaveTextContent(/₹|\brs\.?\s*\d|\blakh|\bcrore|\d\s*(%|per cent)/i)
  })
})
