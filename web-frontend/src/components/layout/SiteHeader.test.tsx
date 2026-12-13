import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { primaryNav } from '@/config/site'

import { SiteHeader } from './SiteHeader'

describe('SiteHeader', () => {
  it('renders the primary navigation with an anchor per section', () => {
    render(<SiteHeader />)
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    for (const item of primaryNav) {
      expect(within(nav).getByRole('link', { name: item.label })).toHaveAttribute(
        'href',
        `#${item.id}`,
      )
    }
  })

  it('opens the mobile menu as a dialog and closes it with Escape', async () => {
    const user = userEvent.setup()
    render(<SiteHeader />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const dialog = await screen.findByRole('dialog')
    const quote = within(dialog).getByRole('link', { name: /^get a quote/i })
    expect(quote.getAttribute('href')).toMatch(/^https:\/\/wa\.me\//)
    expect(quote).toHaveAttribute('target', '_blank')
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
