import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { EvidenceRotator } from './EvidenceRotator'

const items = [
  { figure: '1%', statement: 'First statistic.', sources: [{ label: 'Source A', year: '2025' }] },
  { figure: '2%', statement: 'Second statistic.', sources: [{ label: 'Source B', year: '2026' }] },
  { figure: '3%', statement: 'Third statistic.', sources: [{ label: 'Source C', year: '2026' }] },
]

describe('EvidenceRotator', () => {
  it('shows the first statistic and hides the rest until chosen', async () => {
    const user = userEvent.setup()
    render(<EvidenceRotator label="What the data shows" items={items} />)

    expect(screen.getByRole('group', { name: 'What the data shows' })).toBeInTheDocument()
    const slide = (text: string) => screen.getByText(text).closest('[aria-roledescription="slide"]')
    expect(slide('First statistic.')).not.toHaveClass('invisible')
    expect(slide('Second statistic.')).toHaveClass('invisible')

    await user.click(screen.getByRole('button', { name: 'Statistic 2: 2%' }))
    expect(screen.getByRole('button', { name: 'Statistic 2: 2%' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    expect(slide('Second statistic.')).not.toHaveClass('invisible')
    expect(slide('First statistic.')).toHaveClass('invisible')
  })

  it('keeps each source with its statistic', () => {
    render(<EvidenceRotator label="Data" items={items} />)
    for (const item of items) {
      expect(screen.getByText(item.statement).parentElement).toHaveTextContent(
        item.sources[0]?.label ?? '',
      )
    }
  })

  it('renders nothing without statistics, and no controls for just one', () => {
    const { container, rerender } = render(<EvidenceRotator label="Data" items={[]} />)
    expect(container).toBeEmptyDOMElement()

    rerender(<EvidenceRotator label="Data" items={items.slice(0, 1)} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
