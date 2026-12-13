import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { BusinessModelSection } from '..'

describe('BusinessModelSection', () => {
  it('is a labelled region with the recurring loop as an ordered list of four steps', () => {
    render(<BusinessModelSection />)

    expect(
      screen.getByRole('region', { name: 'One install, years of scheduled visits' }),
    ).toBeInTheDocument()

    const loop = screen.getByRole('list', { name: 'The recurring loop' })
    expect(loop.tagName).toBe('OL')
    const steps = within(loop).getAllByRole('listitem')
    expect(steps).toHaveLength(4)
    expect(steps[0]).toHaveTextContent(/^Step 1Kit install/)
    expect(steps[3]).toHaveTextContent(/^Step 4Quarterly compliance reports/)

    // The hub figure is an operational cadence and must be readable, not decorative.
    expect(screen.getByText('scheduled refill visits a year, per kit')).toBeVisible()
  })

  it('shows the three roadmap phases in order, with status in text', () => {
    render(<BusinessModelSection />)

    const phases = within(screen.getByRole('list', { name: 'Roadmap' })).getAllByRole('heading', {
      level: 4,
    })
    expect(phases.map((heading) => heading.textContent)).toEqual([
      'Now',
      'Portals for clients, agents and partners',
      'Subscriptions and scale',
    ])
    expect(screen.getByText('In progress')).toBeInTheDocument()
    expect(screen.getAllByText(/^Status:/)).toHaveLength(3)
  })

  it('offers WhatsApp (new tab), email (same tab) and a link to the team', () => {
    render(<BusinessModelSection />)

    const whatsapp = screen.getByRole('link', { name: /request on whatsapp/i })
    expect(whatsapp.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/\d+\?text=/)
    expect(whatsapp).toHaveAttribute('target', '_blank')
    expect(whatsapp).toHaveAttribute('rel', 'noopener noreferrer')

    const email = screen.getByRole('link', { name: /request by email/i })
    expect(email.getAttribute('href')).toMatch(/^mailto:/)
    expect(email).not.toHaveAttribute('target')

    expect(screen.getByRole('link', { name: 'Meet the team' })).toHaveAttribute('href', '#team')
  })

  it('carries no money figures, projections or percentages', () => {
    render(<BusinessModelSection />)

    const section = screen.getByRole('region', { name: 'One install, years of scheduled visits' })
    expect(section).not.toHaveTextContent(/₹|\$|%|crore|lakh|\bcr\b/i)
  })
})
