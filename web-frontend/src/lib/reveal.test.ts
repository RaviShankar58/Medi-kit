import { afterEach, describe, expect, it } from 'vitest'

import { observeReveal } from './reveal'

describe('observeReveal', () => {
  afterEach(() => {
    document.documentElement.classList.remove('js-reveal')
  })

  it('reveals immediately when reveal animations are not enabled', () => {
    const element = document.createElement('div')
    const cleanup = observeReveal(element)
    expect(element.hasAttribute('data-revealed')).toBe(true)
    cleanup()
  })

  it('reveals immediately when IntersectionObserver is unavailable, even with js-reveal set', () => {
    document.documentElement.classList.add('js-reveal')
    const element = document.createElement('div')
    observeReveal(element)
    // jsdom has no IntersectionObserver, so content must never stay hidden.
    expect(element.hasAttribute('data-revealed')).toBe(true)
  })
})
