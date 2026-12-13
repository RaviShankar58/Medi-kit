import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'

import { useRevealRef } from '@/hooks/useRevealRef'

type RevealTag = 'div' | 'li' | 'article' | 'figure' | 'span' | 'header'

interface RevealProps extends HTMLAttributes<HTMLElement> {
  as?: RevealTag
  /** Stagger delay in milliseconds. */
  delay?: number
  children?: ReactNode
}

/**
 * Fades and lifts its content into place the first time it scrolls into view.
 * Do not use for above-the-fold content (it would delay LCP); use `animate-fade-up` there.
 */
export function Reveal({ as: Tag = 'div', delay, style, children, ...rest }: RevealProps) {
  const ref = useRevealRef()
  const mergedStyle: CSSProperties | undefined =
    delay !== undefined ? ({ ...style, '--reveal-delay': `${delay}ms` } as CSSProperties) : style

  return (
    <Tag ref={ref} data-reveal="" style={mergedStyle} {...rest}>
      {children}
    </Tag>
  )
}
