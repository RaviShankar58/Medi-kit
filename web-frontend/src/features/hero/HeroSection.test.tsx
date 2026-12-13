import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

import { heroContent, whatsappDemo } from '@/data/hero'

import { HeroSection } from '.'

const [orderFlow, qrFlow] = whatsappDemo.flows

describe('HeroSection', () => {
  it('renders the core promise as the only h1 and labels the section with it', () => {
    render(<HeroSection />)

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent('We don’t just sell first-aid kits. We keep them ready.')
    expect(heading).toHaveAttribute('id', 'top-title')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)

    const section = screen.getByRole('region', { name: /we keep them ready/i })
    expect(section).toHaveAttribute('id', 'top')
  })

  it('sends "Get a quote" to WhatsApp and the secondary CTA to how it works', () => {
    render(<HeroSection />)

    const quote = screen.getByRole('link', { name: /get a quote/i })
    expect(quote.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/\d+\?text=/)
    expect(quote).toHaveAttribute('target', '_blank')
    expect(quote).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.getByRole('link', { name: /see how refills work/i })).toHaveAttribute(
      'href',
      '#how-it-works',
    )
  })

  it('shows every typed line, still, without motion, and reads them out once', () => {
    render(<HeroSection />)

    expect(heroContent.typedLines.length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText(heroContent.typedLines.join(' '))).toHaveClass('sr-only')
    for (const line of heroContent.typedLines) {
      expect(screen.getByText(line).closest('[aria-hidden="true"]')).not.toBeNull()
    }
  })

  it('has no floating notifications over the phone', () => {
    render(<HeroSection />)
    expect(screen.queryByText(/refill requested via whatsapp/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/compliance report q3 ready/i)).not.toBeInTheDocument()
  })

  it('lists the four service promises', () => {
    render(<HeroSection />)

    const promises = screen.getByRole('list', { name: /what the service includes/i })
    const items = within(promises).getAllByRole('listitem')
    expect(items).toHaveLength(4)
    expect(promises).toHaveTextContent(/3–4 scheduled a year/)
    expect(promises).toHaveTextContent(/30–60 days ahead/)
  })

  it('captions the WhatsApp demo as illustrative and offers both flows as tabs', () => {
    render(<HeroSection />)

    const figure = screen.getByRole('figure')
    expect(within(figure).getByText('Illustrative')).toBeInTheDocument()

    const tablist = within(figure).getByRole('tablist', { name: whatsappDemo.flowsLabel })
    expect(
      within(tablist)
        .getAllByRole('tab')
        .map((tab) => tab.textContent),
    ).toEqual(whatsappDemo.flows.map((flow) => flow.label))
    expect(within(tablist).getByRole('tab', { selected: true })).toHaveTextContent('Order a kit')
  })

  it('stays still without motion and shows the whole flow, with the last step current', () => {
    // jsdom has no matchMedia, which the demo treats as a reduced-motion preference.
    render(<HeroSection />)

    expect(screen.getByRole('button', { name: 'Play the demo' })).toBeInTheDocument()
    const steps = within(screen.getByRole('list', { name: 'Steps' })).getAllByRole('button')
    expect(steps).toHaveLength(orderFlow?.stages.length ?? 0)
    expect(steps.at(-1)).toHaveAttribute('aria-current', 'step')
    expect(
      screen.getByText('You get a reference straight away, and our team calls to confirm.'),
    ).toBeInTheDocument()
  })

  it('jumps to a step, switches flows and toggles playback from the controls', async () => {
    const user = userEvent.setup()
    render(<HeroSection />)

    await user.click(screen.getByRole('button', { name: 'Step 2: Pick a kit' }))
    expect(screen.getByRole('button', { name: 'Step 2: Pick a kit' })).toHaveAttribute(
      'aria-current',
      'step',
    )
    expect(screen.getByText(/We reply with our kits and prices/)).toBeInTheDocument()

    await user.click(screen.getByRole('tab', { name: 'Scan kit QR' }))
    const steps = within(screen.getByRole('list', { name: 'Steps' })).getAllByRole('button')
    expect(steps).toHaveLength(qrFlow?.stages.length ?? 0)
    expect(screen.getByRole('button', { name: 'Step 1: Scan the QR' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Play the demo' }))
    expect(screen.getByRole('button', { name: 'Pause the demo' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Pause the demo' }))
    expect(screen.getByRole('button', { name: 'Play the demo' })).toBeInTheDocument()
  })

  it('hides the drawn phone from assistive tech', () => {
    render(<HeroSection />)
    const phoneText = screen.getByText('Business account')
    expect(phoneText.closest('[aria-hidden="true"]')).not.toBeNull()
  })

  it('hydrates the prerendered hero without warnings', () => {
    const container = document.createElement('div')
    container.innerHTML = renderToString(<HeroSection />)
    document.body.appendChild(container)

    const consoleError = vi.spyOn(console, 'error')
    render(<HeroSection />, { container, hydrate: true })
    expect(consoleError).not.toHaveBeenCalled()
    consoleError.mockRestore()
  })
})
