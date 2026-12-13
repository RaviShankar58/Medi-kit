import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { problemContent } from '@/data/problem'

import { ProblemSection } from '.'

describe('ProblemSection', () => {
  it('frames the problem with the buyer’s questions', () => {
    render(<ProblemSection />)

    expect(screen.getByRole('region', { name: /is it ready\?/i })).toHaveAttribute('id', 'problem')

    const questions = screen.getByRole('list', { name: /questions to ask/i })
    expect(within(questions).getAllByRole('listitem')).toHaveLength(3)
    expect(questions).toHaveTextContent('Who refills the box after an incident?')
    expect(questions).toHaveTextContent('What will you show the inspector?')
  })

  it('shows the three failure modes as h3 cards', () => {
    render(<ProblemSection />)

    const modes = screen.getByRole('list', { name: /three ways a first-aid kit fails/i })
    const headings = within(modes)
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent)
    expect(headings).toEqual(['Empty', 'Expired', 'Unrecorded'])
  })

  it('cites every statistic directly under it', () => {
    render(<ProblemSection />)

    const statement = screen.getByText(/social audit of government schools in Una district/i)
    expect(statement).toHaveTextContent(/13% of the schools audited/)
    expect(statement.parentElement).toHaveTextContent(/Source:\s*HPU social audit/i)

    for (const item of problemContent.evidence) {
      expect(screen.getByText(item.statement).parentElement).toHaveTextContent(/Sources?:/)
    }
  })

  it('opens with the promise, without a link', () => {
    render(<ProblemSection />)

    expect(
      screen.getByText('A first-aid box is only as good as the last time someone checked it.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('With BasicKit, that check is our job, on a fixed schedule.'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /see how it works/i })).not.toBeInTheDocument()
  })
})
