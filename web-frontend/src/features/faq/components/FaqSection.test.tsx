import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { faqs } from '@/data/faq'

import { FaqSection } from './FaqSection'

describe('FaqSection', () => {
  it('renders every question as a collapsed accordion trigger', () => {
    render(<FaqSection />)

    expect(screen.getByRole('region', { name: /questions we are asked most/i })).toBeInTheDocument()
    for (const faq of faqs) {
      expect(screen.getByRole('button', { name: faq.question })).toHaveAttribute(
        'aria-expanded',
        'false',
      )
    }
  })

  it('opens an answer on click', async () => {
    const user = userEvent.setup()
    render(<FaqSection />)

    const trigger = screen.getByRole('button', { name: 'How often are kits refilled?' })
    const answer = screen.getByText(/we visit 3–4 times a year/i)
    expect(answer).not.toBeVisible()

    await user.click(trigger)

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(answer).toBeVisible()
  })

  it('opens and closes answers from the keyboard with Enter and Space', async () => {
    const user = userEvent.setup()
    render(<FaqSection />)

    const first = screen.getByRole('button', { name: 'What does the QR code on the kit do?' })
    const second = screen.getByRole('button', { name: 'Who issues the invoice?' })

    first.focus()
    await user.keyboard('{Enter}')
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/scanning it opens a whatsapp chat/i)).toBeVisible()

    second.focus()
    await user.keyboard(' ')
    expect(second).toHaveAttribute('aria-expanded', 'true')
    // Several answers may be open at once.
    expect(first).toHaveAttribute('aria-expanded', 'true')

    first.focus()
    await user.keyboard('{Enter}')
    expect(first).toHaveAttribute('aria-expanded', 'false')
  })

  it('cites sources under the legal answer and keeps answers plain text', async () => {
    const user = userEvent.setup()
    render(<FaqSection />)

    await user.click(screen.getByRole('button', { name: 'Which laws apply to us?' }))
    const oshCode = screen.getByRole('link', {
      name: /occupational safety, health and working conditions code, 2020, s\.24/i,
    })
    expect(oshCode.getAttribute('href')).toMatch(/^https:\/\//)
    expect(oshCode).toHaveAttribute('rel', 'noopener noreferrer')
    expect(
      screen.getByText(/ministry of education, guidelines on school safety/i),
    ).toBeInTheDocument()
    for (const faq of faqs) {
      expect(faq.answer).not.toMatch(/[<>]/)
    }
  })

  it('hands questions off to WhatsApp and email, with no form', () => {
    const { container } = render(<FaqSection />)

    const whatsapp = screen.getByRole('link', { name: /ask on whatsapp/i })
    expect(whatsapp.getAttribute('href')).toMatch(/^https:\/\/wa\.me\//)
    expect(whatsapp).toHaveAttribute('target', '_blank')
    const email = screen.getByRole('link', { name: /email your question/i })
    expect(email.getAttribute('href')).toMatch(/^mailto:/)
    expect(email).not.toHaveAttribute('target')
    expect(container.querySelector('form')).toBeNull()
  })

  it('includes every (collapsed) answer in the server-rendered HTML', () => {
    const html = renderToString(<FaqSection />)

    for (const faq of faqs) {
      expect(html).toContain(faq.answer.slice(0, 30))
    }
  })
})
