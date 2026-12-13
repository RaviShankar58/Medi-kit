import { describe, expect, it } from 'vitest'

import { cn } from './utils'

describe('cn', () => {
  it('keeps the custom type sizes next to a text colour', () => {
    expect(cn('text-title font-semibold', 'text-foreground')).toBe(
      'text-title font-semibold text-foreground',
    )
    expect(cn('text-lead', 'text-white/75')).toBe('text-lead text-white/75')
    expect(cn('text-display', 'text-foreground')).toBe('text-display text-foreground')
  })

  it('still resolves real conflicts', () => {
    expect(cn('text-title', 'text-lg')).toBe('text-lg')
    expect(cn('text-muted-foreground', 'text-foreground')).toBe('text-foreground')
    expect(cn('px-2', false, 'px-4')).toBe('px-4')
  })
})
