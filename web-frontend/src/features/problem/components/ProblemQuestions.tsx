import { CircleQuestionMark } from 'lucide-react'

import { Reveal } from '@/components/shared/Reveal'
import { cn } from '@/lib/utils'

import type { ProblemQuestion } from '../types'

/** Desktop-only staggered indent, so the questions read like a conversation. */
const indentClass = ['', 'lg:pl-10', 'lg:pl-20'] as const

interface ProblemQuestionsProps {
  label: string
  questions: readonly ProblemQuestion[]
  className?: string
}

export function ProblemQuestions({ label, questions, className }: ProblemQuestionsProps) {
  return (
    <ul aria-label={label} className={cn('flex flex-col gap-3', className)}>
      {questions.map((question, index) => (
        <Reveal
          as="li"
          key={question.id}
          delay={80 + index * 80}
          className={cn('flex', indentClass[index % indentClass.length])}
        >
          <p className="inline-flex items-start gap-3 rounded-3xl rounded-bl-lg glass px-4 py-3 text-base font-medium text-foreground md:px-5 md:py-3.5 md:text-lg">
            <CircleQuestionMark
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-brand-600 md:mt-1"
            />
            {question.text}
          </p>
        </Reveal>
      ))}
    </ul>
  )
}
