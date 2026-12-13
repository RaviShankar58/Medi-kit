import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { sectionIds } from '@/config/site'
import { platformChat, platformComingNext, platformLiveGroups } from '@/data/platform'

import { PlatformSection } from './PlatformSection'

describe('PlatformSection', () => {
  it('is a labelled section with the platform headline', () => {
    render(<PlatformSection />)
    const section = screen.getByRole('region', { name: /scan the kit/i })
    expect(section).toHaveAttribute('id', sectionIds.platform)
    expect(
      within(section).getByRole('heading', { level: 2, name: /scan the kit/i }),
    ).toBeInTheDocument()
  })

  it('renders the "Live in pilot" group with both audiences', () => {
    render(<PlatformSection />)
    const live = screen.getByRole('group', { name: 'Live in pilot' })
    for (const group of platformLiveGroups) {
      expect(within(live).getByRole('heading', { level: 3, name: group.title })).toBeInTheDocument()
      for (const feature of group.features) {
        expect(within(live).getByText(feature.title)).toBeInTheDocument()
      }
    }
  })

  it('renders the "Coming next" group separately from the pilot', () => {
    render(<PlatformSection />)
    const next = screen.getByRole('group', { name: 'Coming next' })
    expect(within(next).getAllByRole('listitem')).toHaveLength(platformComingNext.features.length)
    const live = screen.getByRole('group', { name: 'Live in pilot' })
    for (const feature of platformComingNext.features) {
      expect(within(live).queryByText(feature.title)).not.toBeInTheDocument()
    }
  })

  it('labels the chat mockup as illustrative and shows the refill flow', () => {
    render(<PlatformSection />)
    const figure = screen.getByRole('figure', { name: /illustrative conversation/i })
    expect(within(figure).getByText('KIT-OFFICE01')).toBeInTheDocument()
    expect(within(figure).getByText('ORD-5001')).toBeInTheDocument()
    // Kit levels are shown as text, not colour alone.
    expect(within(figure).getAllByText('Low')).toHaveLength(2)
    expect(within(figure).getAllByText('OK')).toHaveLength(2)
    const messages = within(figure).getByRole('list', { name: 'Messages' })
    expect(messages.querySelectorAll(':scope > li')).toHaveLength(platformChat.messages.length)
    // Reply buttons in the mockup are pictures, not controls.
    expect(within(figure).queryByRole('button')).not.toBeInTheDocument()
  })

  it('shows the batch traceability table with an illustrative caption', () => {
    render(<PlatformSection />)
    const table = screen.getByRole('table', { name: 'Batch traceability' })
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent),
    ).toEqual(['Item', 'Batch', 'Expiry', 'Location'])
    expect(within(table).getByText(/illustrative/i)).toBeInTheDocument()
  })
})
