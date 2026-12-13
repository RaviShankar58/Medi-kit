import type { ReactNode } from 'react'

import type { SectionId } from '@/config/site'
import { cn } from '@/lib/utils'

import { Reveal } from './Reveal'

interface SectionHeaderProps {
  /** Must match the parent <Section id>; becomes the heading id `${sectionId}-title`. */
  sectionId: SectionId
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  /** Use on dark backgrounds. */
  tone?: 'default' | 'inverted'
  className?: string
}

export function SectionHeader({
  sectionId,
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'default',
  className,
}: SectionHeaderProps) {
  const inverted = tone === 'inverted'
  return (
    <Reveal
      as="header"
      className={cn(
        'flex max-w-3xl flex-col gap-4',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            'inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase',
            inverted ? 'glass-dark text-brand-200' : 'glass-subtle text-brand-700',
          )}
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={`${sectionId}-title`}
        className={cn('text-title font-semibold', inverted ? 'text-white' : 'text-foreground')}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn('text-lead', inverted ? 'text-white/75' : 'text-muted-foreground')}>
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
