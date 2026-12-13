import { ArrowRight } from 'lucide-react'

import { IconTile } from '@/components/shared/IconTile'
import { cn } from '@/lib/utils'

import type { ContactChannel } from '../types'

interface ContactActionCardProps {
  channel: ContactChannel
}

/**
 * A large, card-shaped link (not a form). The title is the accessible name; the detail and
 * description are read as its description.
 */
export function ContactActionCard({ channel }: ContactActionCardProps) {
  const primary = channel.primary === true
  const titleId = `contact-${channel.id}-title`
  const detailId = `contact-${channel.id}-detail`
  const descriptionId = `contact-${channel.id}-description`

  return (
    <a
      href={channel.href}
      target={channel.external ? '_blank' : undefined}
      rel={channel.external ? 'noopener noreferrer' : undefined}
      aria-labelledby={titleId}
      aria-describedby={`${detailId} ${descriptionId}`}
      className={cn(
        'group/card flex min-h-24 items-center gap-4 rounded-3xl p-4 transition-transform duration-300 ease-[var(--ease-out-soft)] focus-visible:outline-white motion-safe:hover:-translate-y-0.5 sm:gap-5 sm:p-5',
        primary
          ? 'bg-white text-brand-950 shadow-xl shadow-brand-950/40'
          : 'glass-dark text-white hover:border-white/30',
      )}
    >
      <IconTile
        icon={channel.icon}
        tone={primary ? 'brand' : 'inverted'}
        className="sm:size-14 sm:[&_svg]:size-6"
      />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <span id={titleId} className="text-lg font-semibold tracking-tight">
            {channel.title}
            {channel.external ? (
              <>
                {' '}
                <span className="sr-only">(opens in a new tab)</span>
              </>
            ) : null}
          </span>
          <span
            id={detailId}
            className={cn(
              'text-sm font-medium break-all',
              primary ? 'text-brand-700' : 'text-white/80',
            )}
          >
            {channel.detail}
          </span>
        </span>
        <span
          id={descriptionId}
          className={cn(
            'text-sm leading-relaxed',
            primary ? 'text-muted-foreground' : 'text-white/75',
          )}
        >
          {channel.description}
        </span>
      </span>
      <ArrowRight
        aria-hidden="true"
        className={cn(
          'hidden size-5 shrink-0 transition-transform duration-200 group-hover/card:translate-x-0.5 sm:block',
          primary ? 'text-primary' : 'text-white/80',
        )}
      />
    </a>
  )
}
