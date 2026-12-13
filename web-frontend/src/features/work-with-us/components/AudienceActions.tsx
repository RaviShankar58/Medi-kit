import { Mail, MessageCircle } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import type { AudienceContact } from '../types'

interface AudienceActionsProps {
  contact: AudienceContact
  tone?: 'default' | 'inverted'
  className?: string
}

/** WhatsApp (primary) and email hand-offs with pre-filled messages. Nothing is submitted here. */
export function AudienceActions({ contact, tone = 'default', className }: AudienceActionsProps) {
  const inverted = tone === 'inverted'
  const focusRing = inverted ? 'focus-visible:ring-white/70' : undefined
  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      <a
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          buttonVariants({ variant: inverted ? 'inverted' : 'default', size: 'lg' }),
          focusRing,
        )}
      >
        <MessageCircle aria-hidden="true" />
        {contact.whatsapp.label}{' '}
        <span className="sr-only">
          {contact.whatsapp.srSuffix ? `${contact.whatsapp.srSuffix} ` : null}(opens in a new tab)
        </span>
      </a>
      <a
        href={contact.mailtoHref}
        className={cn(
          buttonVariants({ variant: inverted ? 'ghost' : 'glass', size: 'lg' }),
          inverted && 'text-white ring-1 ring-white/30 hover:bg-white/10 hover:text-white',
          focusRing,
        )}
      >
        <Mail aria-hidden="true" />
        {contact.email.label}
        {contact.email.srSuffix ? (
          <>
            {' '}
            <span className="sr-only">{contact.email.srSuffix}</span>
          </>
        ) : null}
      </a>
    </div>
  )
}
