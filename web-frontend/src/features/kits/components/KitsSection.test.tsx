import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { kitPricing, kitsIntro, kitTiers, showIndicativePrices } from '@/data/kits'

import { whatsappHref } from '@/lib/contact'

import { formatPriceBand } from '../utils'
import { KitsSection } from './KitsSection'

describe('KitsSection', () => {
  it('renders the section heading and every kit option', () => {
    render(<KitsSection />)
    expect(screen.getByRole('region', { name: kitsIntro.title })).toBeInTheDocument()
    expect(kitTiers.length).toBeGreaterThanOrEqual(4)
    for (const tier of kitTiers) {
      expect(screen.getByRole('heading', { level: 3, name: tier.name })).toBeInTheDocument()
    }
  })

  it('follows the showIndicativePrices content flag by default', () => {
    render(<KitsSection />)
    expect(screen.queryAllByText(kitPricing.onRequest)).toHaveLength(
      showIndicativePrices ? 0 : kitTiers.length,
    )
  })

  it('shows each indicative price band when prices are shown', () => {
    render(<KitsSection showPrices />)
    expect(screen.getByText(formatPriceBand({ min: 2000, max: 4000 }))).toHaveTextContent(
      '₹2,000 – ₹4,000',
    )
    for (const tier of kitTiers) {
      const card = screen.getByRole('group', { name: tier.name })
      expect(within(card).getByText(formatPriceBand(tier.priceBand))).toBeInTheDocument()
      expect(within(card).getByText(kitPricing.label)).toBeInTheDocument()
    }
    expect(screen.queryByText(kitPricing.onRequest)).not.toBeInTheDocument()
  })

  it('shows "Price on request" instead of prices when prices are hidden', () => {
    render(<KitsSection showPrices={false} />)
    expect(screen.getAllByText(kitPricing.onRequest)).toHaveLength(kitTiers.length)
    expect(screen.queryByText(/₹/)).not.toBeInTheDocument()
  })

  it('gives every tier a WhatsApp quote link and no made-up badges', () => {
    render(<KitsSection />)
    const links = screen.getAllByRole('link', { name: /request a quote/i })
    expect(links).toHaveLength(kitTiers.length)
    for (const link of links) {
      expect(link.getAttribute('href')).toBe(whatsappHref('quote'))
      expect(link).toHaveAttribute('target', '_blank')
      // The WhatsApp logo before the label and the arrow after it.
      expect(link.querySelectorAll('svg')).toHaveLength(2)
    }
    expect(screen.getAllByText('QR-linked Smart Kit')).toHaveLength(kitTiers.length)
    expect(screen.getAllByText('Refill plan: 3–4 visits a year')).toHaveLength(kitTiers.length)
    expect(screen.queryByText(/most popular/i)).not.toBeInTheDocument()
  })

  it('no longer shows the contents list or the Smart QR callout', () => {
    render(<KitsSection />)
    expect(screen.queryByText(/Annexure I/)).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Smart QR Kit' })).not.toBeInTheDocument()
  })
})
