import type { HTMLAttributes, ReactNode } from 'react'

import type { SectionId } from '@/config/site'
import { cn } from '@/lib/utils'

interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, 'id'> {
  id: SectionId
  /** Wrap children in the page container (default true). */
  contained?: boolean
  children: ReactNode
}

/**
 * Page section with consistent vertical rhythm and an accessible name.
 * The section is labelled by the element with id `${id}-title` (rendered by <SectionHeader>).
 *
 * `overflow-x: clip` keeps decorative <Aurora> glows from widening the page: on mobile Chrome,
 * `overflow-x: clip` on <body> alone still lets them grow the layout viewport (the page loads
 * zoomed out). Unlike `hidden`, `clip` leaves vertical overflow visible, so glows can still
 * bleed into neighbouring sections, and it creates no scroll container.
 */
export function Section({ id, contained = true, className, children, ...rest }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('relative isolate overflow-x-clip py-20 md:py-28', className)}
      {...rest}
    >
      {contained ? <div className="container-page">{children}</div> : children}
    </section>
  )
}
