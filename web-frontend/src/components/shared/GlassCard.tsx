import type { HTMLAttributes, ReactNode } from 'react'

import { cn } from '@/lib/utils'

type GlassVariant = 'default' | 'strong' | 'subtle' | 'tint' | 'dark'

const variantClass: Record<GlassVariant, string> = {
  default: 'glass',
  strong: 'glass-strong',
  subtle: 'glass-subtle',
  tint: 'glass-tint',
  dark: 'glass-dark text-white',
}

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: GlassVariant
  /** Adds a gentle hover lift; use only for cards that are (or contain) a single primary action. */
  interactive?: boolean
  children?: ReactNode
}

export function GlassCard({
  variant = 'default',
  interactive = false,
  className,
  children,
  ...rest
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'relative rounded-3xl p-6 md:p-7',
        variantClass[variant],
        interactive && 'hover-lift',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
