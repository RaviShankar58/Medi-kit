import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'

interface LogoMarkProps {
  className?: string
}

/** Placeholder brand mark: white cross on green (ISO 7010 first-aid sign). Replace with the founder's logo. */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn('size-8', className)}>
      <defs>
        <linearGradient id="logo-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.66 0.15 162)" />
          <stop offset="1" stopColor="oklch(0.48 0.12 162)" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#logo-fill)" />
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        fill="none"
        stroke="white"
        strokeOpacity="0.35"
      />
      <path d="M13 7.5h6v5.5h5.5v6H19v5.5h-6V19H7.5v-6H13z" fill="white" />
    </svg>
  )
}

interface LogoProps {
  className?: string
  tone?: 'default' | 'inverted'
}

export function Logo({ className, tone = 'default' }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark />
      <span
        className={cn(
          'font-heading text-lg font-semibold tracking-tight',
          tone === 'inverted' ? 'text-white' : 'text-foreground',
        )}
      >
        {siteConfig.name}
      </span>
    </span>
  )
}
