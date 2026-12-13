import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HowItWorksSection } from '.'

describe('HowItWorksSection', () => {
  it('renders the five steps, in order, as an ordered list', () => {
    render(<HowItWorksSection />)

    const list = screen.getByRole('list', { name: /refill cycle/i })
    expect(list.tagName).toBe('OL')

    const steps = within(list).getAllByRole('listitem')
    expect(steps).toHaveLength(5)
    expect(steps[0]).toHaveTextContent(/^Step 1/)
    expect(steps[4]).toHaveTextContent(/^Step 5/)

    const titles = within(list)
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent)
    expect(titles).toEqual([
      'Kit installed',
      'Alerts',
      'Refill order generated',
      'Delivery and restock',
      'Compliance report',
    ])
  })

  it('states in text that the cycle loops back to step 2', () => {
    render(<HowItWorksSection />)

    // One marker for mobile and one for desktop; CSS shows only one of them.
    expect(screen.getAllByText(/steps 2 to 5 repeat through the year/i).length).toBeGreaterThan(0)
    expect(screen.getByText('Back to step 2')).toBeInTheDocument()
  })

  it('explains what clients pay for without mentioning visit charges', () => {
    render(<HowItWorksSection />)

    const heading = screen.getByRole('heading', { level: 3, name: 'What you pay for' })
    const note = heading.closest('div')?.parentElement
    expect(note).toHaveTextContent(/only the medicines and items your site actually used/i)
    expect(screen.getByRole('region', { name: /refill cycle/i })).not.toHaveTextContent(
      /visit (charge|fee)/i,
    )
    expect(screen.getByRole('link', { name: /get a quote/i }).getAttribute('href')).toMatch(
      /^https:\/\/wa\.me\//,
    )
  })
})
