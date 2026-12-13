import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

import { industriesDisclaimer, industrySegments } from '@/data/industries'
import { kitTiers } from '@/data/kits'

import { IndustriesSection } from './IndustriesSection'

/** The founder's launch-focus segment, or the first one. */
const defaultLabel = (industrySegments.find((segment) => segment.focus) ?? industrySegments[0])
  ?.label

describe('IndustriesSection', () => {
  it('renders a tab per segment with the default segment selected', () => {
    render(<IndustriesSection />)
    const tablist = screen.getByRole('tablist', { name: 'Industries' })
    const tabs = within(tablist).getAllByRole('tab')
    expect(tabs.map((tab) => tab.textContent)).toEqual(
      industrySegments.map((segment) => segment.label),
    )
    expect(within(tablist).getByRole('tab', { selected: true })).toHaveAccessibleName(defaultLabel)
    expect(screen.getByRole('tabpanel', { name: defaultLabel })).toBeInTheDocument()
    expect(screen.getByText(industriesDisclaimer)).toBeInTheDocument()
  })

  it('puts every panel in the prerendered HTML and hydrates without warnings', () => {
    const container = document.createElement('div')
    container.innerHTML = renderToString(<IndustriesSection />)
    const panels = container.querySelectorAll('[role="tabpanel"]')
    expect(panels).toHaveLength(industrySegments.length)
    industrySegments.forEach((segment, index) => {
      expect(panels[index]).toHaveTextContent(segment.whatApplies)
    })

    document.body.appendChild(container)
    const consoleError = vi.spyOn(console, 'error')
    render(<IndustriesSection />, { container, hydrate: true })
    expect(consoleError).not.toHaveBeenCalled()
  })

  it('shows the Construction Sites panel on click, citing the OSH Code', async () => {
    const user = userEvent.setup()
    render(<IndustriesSection />)
    await user.click(screen.getByRole('tab', { name: 'Construction Sites' }))

    const panel = await screen.findByRole('tabpanel', { name: 'Construction Sites' })
    expect(within(panel).getAllByText(/OSH Code/).length).toBeGreaterThan(0)
    expect(
      within(panel)
        .getByRole('link', { name: /get a quote for your construction site/i })
        .getAttribute('href'),
    ).toMatch(/^https:\/\/wa\.me\//)
    expect(within(panel).getByRole('link', { name: /industrial \/ premium kit/i })).toHaveAttribute(
      'href',
      '#kits',
    )
  })

  it('moves to Construction Sites with the arrow keys', async () => {
    const user = userEvent.setup()
    render(<IndustriesSection />)
    const first = screen.getByRole('tab', { name: 'Schools & Colleges' })
    act(() => first.focus())
    await user.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}')

    const construction = screen.getByRole('tab', { name: 'Construction Sites' })
    expect(construction).toHaveFocus()
    expect(construction).toHaveAttribute('aria-selected', 'true')
    const panel = await screen.findByRole('tabpanel', { name: 'Construction Sites' })
    expect(within(panel).getAllByText(/OSH Code/).length).toBeGreaterThan(0)
  })
})

describe('industry segment data', () => {
  it('cites at least one source and recommends a real kit tier for every segment', () => {
    expect(industrySegments).toHaveLength(5)
    const tierIds = kitTiers.map((tier) => tier.id)
    for (const segment of industrySegments) {
      expect(segment.sources.length, segment.id).toBeGreaterThan(0)
      expect(tierIds).toContain(segment.recommendedKit)
      expect(segment.typicalRisks.length).toBeGreaterThanOrEqual(3)
      expect(segment.typicalRisks.length).toBeLessThanOrEqual(4)
      expect(segment.howWeHelp.length).toBeGreaterThanOrEqual(3)
      expect(segment.howWeHelp.length).toBeLessThanOrEqual(4)
    }
  })

  it('never cites the repealed Acts as current law or claims a residential mandate', () => {
    for (const segment of industrySegments) {
      const text = `${segment.status} ${segment.whatApplies}`
      for (const repealed of ['Factories Act', 'Building and Other Construction Workers Act']) {
        if (text.includes(repealed)) {
          expect(text).toMatch(new RegExp(`${repealed}, \\d{4} was repealed`))
        }
      }
      expect(text).not.toMatch(/expiry checks? (is|are) required/i)
    }
    const residential = industrySegments.find((segment) => segment.id === 'residential')
    expect(residential?.status).toBe('No general legal mandate')
  })
})
