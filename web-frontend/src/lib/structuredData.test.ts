import { describe, expect, it } from 'vitest'

import { siteConfig } from '@/config/site'

import { buildStructuredData } from './structuredData'

describe('structured data', () => {
  it('emits an Organization for the brand', () => {
    const data = buildStructuredData()
    expect(data.map((entry) => entry['@type'])).toEqual(['Organization'])
    expect(data[0]).toMatchObject({ name: siteConfig.name, areaServed: 'IN' })
  })
})
