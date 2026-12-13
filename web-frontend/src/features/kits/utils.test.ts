import { describe, expect, it } from 'vitest'

import { formatPriceBand, formatRupees, QR_SIZE, qrPatternModules } from './utils'

describe('formatRupees', () => {
  it('uses Indian digit grouping', () => {
    expect(formatRupees(2000)).toBe('₹2,000')
    expect(formatRupees(10000)).toBe('₹10,000')
    expect(formatRupees(125000)).toBe('₹1,25,000')
    expect(formatRupees(950)).toBe('₹950')
  })

  it('formats a price band with an en dash', () => {
    expect(formatPriceBand({ min: 7000, max: 10000 })).toBe('₹7,000 – ₹10,000')
  })
})

describe('qrPatternModules', () => {
  it('is deterministic and stays inside the grid, clear of the centre mark', () => {
    const first = qrPatternModules()
    expect(qrPatternModules()).toEqual(first)
    expect(first.length).toBeGreaterThan(40)
    for (const [x, y] of first) {
      expect(x).toBeGreaterThanOrEqual(0)
      expect(y).toBeLessThan(QR_SIZE)
      expect(x >= 8 && x <= 12 && y >= 8 && y <= 12).toBe(false)
    }
  })
})
