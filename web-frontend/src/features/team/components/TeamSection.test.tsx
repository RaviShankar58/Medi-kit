import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { qualityCheck, teamPillars } from '@/data/team'

import { TeamSection } from './TeamSection'

describe('TeamSection', () => {
  it('renders the section with its heading and four expertise pillars', () => {
    render(<TeamSection />)

    const section = screen.getByRole('region', { name: /expertise in one team/i })
    const pillars = within(section)
      .getAllByRole('listitem')
      .filter((item) => within(item).queryByRole('heading', { level: 3 }))
    expect(pillars).toHaveLength(4)
    expect(teamPillars).toHaveLength(4)

    for (const pillar of teamPillars) {
      expect(within(section).getByRole('heading', { level: 3, name: pillar.title })).toBeVisible()
      expect(within(section).getByText(pillar.highlight)).toBeInTheDocument()
    }
  })

  it('states the pre-dispatch quality check and makes no unproven claims', () => {
    const { container } = render(<TeamSection />)

    expect(screen.getByRole('heading', { level: 3, name: qualityCheck.title })).toBeInTheDocument()
    expect(
      screen.getByText(/assembled and checked against its contents list before dispatch/i),
    ).toBeInTheDocument()
    expect(container).not.toHaveTextContent(/certified|testimonial|award|#1|largest/i)
  })
})
