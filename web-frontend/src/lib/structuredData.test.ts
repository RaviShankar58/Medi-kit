import { describe, expect, it } from 'vitest'

import { faqs } from '@/data/faq'

import { buildFaqPage, buildStructuredData } from './structuredData'

describe('structured data', () => {
  it('emits only an Organization while the FAQ section is off the page', () => {
    const types = buildStructuredData().map((entry) => entry['@type'])
    expect(types).toEqual(['Organization'])
  })

  it('maps every FAQ to a Question with its plain-text answer', () => {
    const page = buildFaqPage(faqs)
    const questions = page.mainEntity as { name: string; acceptedAnswer: { text: string } }[]

    expect(questions).toHaveLength(faqs.length)
    expect(questions[0]).toEqual({
      '@type': 'Question',
      name: faqs[0]?.question,
      acceptedAnswer: { '@type': 'Answer', text: faqs[0]?.answer },
    })
    // Answers must stay plain text: no markup inside JSON-LD.
    for (const question of questions) expect(question.acceptedAnswer.text).not.toMatch(/<[a-z]/i)
  })
})
