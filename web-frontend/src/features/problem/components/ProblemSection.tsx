import { Aurora } from '@/components/shared/Aurora'
import { Reveal } from '@/components/shared/Reveal'
import { Section } from '@/components/shared/Section'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { sectionIds } from '@/config/site'
import { problemContent } from '@/data/problem'

import { EvidenceRotator } from './EvidenceRotator'
import { FailureModeCard } from './FailureModeCard'
import { ProblemQuestions } from './ProblemQuestions'

/** The buyer's problem (PRD message hierarchy: promise, then problem). */
export function ProblemSection() {
  const {
    eyebrow,
    title,
    description,
    questionsLabel,
    questions,
    failureModesLabel,
    failureModes,
    evidenceLabel,
    evidence,
    lead,
  } = problemContent

  return (
    <Section id={sectionIds.problem}>
      <Aurora tone="coral" className="top-1/4 -left-48 size-[34rem]" />
      <Aurora tone="amber" className="-right-48 bottom-1/4 size-[30rem]" />

      <Reveal className="relative mx-auto mb-16 flex max-w-3xl flex-col items-center text-center md:mb-24">
        <Aurora tone="green" className="top-1/2 left-1/2 size-[28rem] -translate-1/2" />
        <p className="text-2xl leading-tight font-semibold tracking-tight text-balance text-foreground md:text-[2.25rem]">
          {lead.statement}
        </p>
        <p className="mt-4 text-lead font-medium text-brand-700">{lead.followUp}</p>
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <SectionHeader
          sectionId={sectionIds.problem}
          eyebrow={eyebrow}
          title={title}
          description={description}
          className="lg:col-span-6"
        />
        <ProblemQuestions label={questionsLabel} questions={questions} className="lg:col-span-6" />
      </div>

      <ul aria-label={failureModesLabel} className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3">
        {failureModes.map((mode, index) => (
          <FailureModeCard key={mode.id} mode={mode} delay={index * 90} />
        ))}
      </ul>

      <Reveal className="mt-5">
        <EvidenceRotator label={evidenceLabel} items={evidence} />
      </Reveal>
    </Section>
  )
}
