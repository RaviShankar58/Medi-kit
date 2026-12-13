import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { sectionIds } from '@/config/site'
import { marketFacts, marketRegulation, marketStats } from '@/data/market'

import { MarketSection } from './MarketSection'

/** Founder-deck figures found wrong or unverifiable; they must never reach the page. */
const FORBIDDEN = ['4,200', '4200', '890', '2.8', 'US$']

const allSourced = [...marketStats, marketRegulation, ...marketFacts]

function statText(stat: (typeof marketStats)[number]): string {
  return [stat.value, stat.unit, stat.equivalent, stat.label].filter(Boolean).join(' ')
}

describe('market data', () => {
  it('gives every stat at least one named source', () => {
    expect(marketStats.length).toBeGreaterThan(0)
    for (const stat of marketStats) {
      expect(stat.sources.length, stat.id).toBeGreaterThan(0)
      for (const source of stat.sources) expect(source.label.trim()).not.toBe('')
    }
  })

  it('contains none of the unverified founder-deck figures', () => {
    for (const stat of marketStats) {
      for (const figure of FORBIDDEN) expect(statText(stat), stat.id).not.toContain(figure)
    }
  })
})

describe('MarketSection', () => {
  it('renders as the investors section with an inverted header', () => {
    render(<MarketSection />)
    const section = screen.getByRole('region', { name: 'Why now' })
    expect(section).toHaveAttribute('id', sectionIds.market)
    expect(within(section).getByRole('heading', { level: 2, name: 'Why now' })).toBeInTheDocument()
  })

  it('renders every stat and a SourceNote for every stat and claim', () => {
    render(<MarketSection />)
    const section = screen.getByRole('region', { name: 'Why now' })

    const figures = within(section).getByRole('list', { name: 'Key figures' })
    const statCards = figures.querySelectorAll(':scope > li')
    expect(statCards).toHaveLength(marketStats.length)
    statCards.forEach((card, index) => {
      const stat = marketStats[index]
      expect(card).toHaveTextContent(stat?.label ?? '')
      expect(within(card as HTMLElement).getByText(/^Sources?:/)).toBeInTheDocument()
    })

    // One SourceNote per stat, one for the regulation panel, one per fact card.
    expect(within(section).getAllByText(/^Sources?:/)).toHaveLength(allSourced.length)

    for (const item of allSourced) {
      for (const source of item.sources) {
        expect(section).toHaveTextContent(source.label)
        if (source.url) {
          const links = within(section)
            .getAllByRole('link', { name: source.label })
            .filter((link) => link.getAttribute('href') === source.url)
          expect(links.length, source.label).toBeGreaterThan(0)
          for (const link of links) {
            expect(link).toHaveAttribute('target', '_blank')
            expect(link).toHaveAttribute('rel', 'noopener noreferrer')
          }
        }
      }
    }
  })

  it('shows the regulation timeline in order', () => {
    render(<MarketSection />)
    const timeline = screen.getByRole('list', { name: marketRegulation.timelineLabel })
    const steps = timeline.querySelectorAll(':scope > li')
    expect(Array.from(steps, (step) => step.querySelector('p')?.textContent)).toEqual(
      marketRegulation.milestones.map((milestone) => milestone.date),
    )
  })

  it('never shows the unverified market sizes anywhere in the section', () => {
    render(<MarketSection />)
    const text = screen.getByRole('region', { name: 'Why now' }).textContent ?? ''
    for (const figure of FORBIDDEN) expect(text).not.toContain(figure)
    expect(text).not.toMatch(/zero competitors|first mover/i)
  })
})
