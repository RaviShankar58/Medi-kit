import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { complianceReportSample, services } from '@/data/services'

import { ServicesSection } from './ServicesSection'

describe('ServicesSection', () => {
  it('renders all five services as headings', () => {
    render(<ServicesSection />)
    expect(
      screen.getByRole('heading', { level: 2, name: /stocked, in date and on record/i }),
    ).toBeInTheDocument()
    expect(services).toHaveLength(5)
    const headings = screen.getAllByRole('heading', { level: 3 })
    expect(headings.map((heading) => heading.textContent)).toEqual(
      services.map((service) => service.title),
    )
  })

  it('features exactly one service and captions the report preview as illustrative', () => {
    render(<ServicesSection />)
    expect(services.filter((service) => service.featured)).toHaveLength(1)
    const figure = screen.getByRole('figure')
    expect(figure).toHaveTextContent(complianceReportSample.title)
    expect(figure).toHaveTextContent('Sample layout, illustrative')
    // Status is never colour alone: every line carries a text label.
    for (const line of complianceReportSample.lines) {
      expect(screen.getByText(line.statusLabel)).toBeInTheDocument()
    }
  })
})
