import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { KitCarousel } from './KitCarousel'

const CARD = 220

/** jsdom has no layout, so give the row and its cards fixed sizes. */
function renderRow() {
  render(
    <KitCarousel label="Kit options">
      {[1, 2, 3, 4, 5].map((n) => (
        <div key={n}>Card {n}</div>
      ))}
    </KitCarousel>,
  )
  const region = screen.getByRole('region', { name: 'Kit options' })
  const track = within(region).getByRole('list')
  let scrollLeft = 0
  Object.defineProperties(track, {
    scrollWidth: { configurable: true, value: 5 * CARD },
    clientWidth: { configurable: true, value: 2.5 * CARD },
    scrollLeft: {
      configurable: true,
      get: () => scrollLeft,
      set: (value: number) => {
        scrollLeft = value
      },
    },
  })
  within(track)
    .getAllByRole('listitem')
    .forEach((item, index) => {
      Object.defineProperty(item, 'offsetLeft', { configurable: true, value: 16 + index * CARD })
    })
  const scrollTo = vi.fn()
  track.scrollTo = scrollTo as unknown as typeof track.scrollTo
  const scrollToX = (x: number) =>
    act(() => {
      track.scrollLeft = x
      fireEvent.scroll(track)
    })
  return { region, track, scrollTo, scrollToX }
}

describe('KitCarousel', () => {
  it('puts every card in one list inside a labelled carousel', () => {
    const { track } = renderRow()
    expect(within(track).getAllByRole('listitem')).toHaveLength(5)
  })

  it('points right with "Swipe" at the start, shows both arrows mid-way, and only left at the end', () => {
    const { scrollToX } = renderRow()
    const prev = () => screen.getByRole('button', { name: 'Previous kit' })
    const next = () => screen.getByRole('button', { name: 'Next kit' })

    scrollToX(0)
    expect(prev()).toHaveClass('invisible')
    expect(next()).not.toHaveClass('invisible')
    expect(next()).toHaveTextContent('Swipe')

    scrollToX(CARD)
    expect(prev()).not.toHaveClass('invisible')
    expect(next()).not.toHaveClass('invisible')
    expect(next()).not.toHaveTextContent('Swipe')

    scrollToX(2.5 * CARD)
    expect(prev()).not.toHaveClass('invisible')
    expect(next()).toHaveClass('invisible')
  })

  it('moves exactly one card per arrow press', async () => {
    const user = userEvent.setup()
    const { scrollTo, scrollToX } = renderRow()

    scrollToX(CARD)
    await user.click(screen.getByRole('button', { name: 'Next kit' }))
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 2 * CARD, behavior: 'auto' })

    await user.click(screen.getByRole('button', { name: 'Previous kit' }))
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 0, behavior: 'auto' })
  })
})
