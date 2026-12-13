import type { SourceRef } from '@/types/content'
import { cn } from '@/lib/utils'

interface SourceNoteProps {
  sources: readonly SourceRef[]
  className?: string
  tone?: 'default' | 'inverted'
}

/** Visible citation line required under every public statistic or legal claim (PRD FR-M2). */
export function SourceNote({ sources, className, tone = 'default' }: SourceNoteProps) {
  if (sources.length === 0) return null
  return (
    <p
      className={cn(
        'text-xs leading-relaxed',
        tone === 'inverted' ? 'text-white/60' : 'text-muted-foreground',
        className,
      )}
    >
      <span className="font-medium">{sources.length > 1 ? 'Sources: ' : 'Source: '}</span>
      {sources.map((source, index) => (
        <span key={`${source.label}-${source.year ?? ''}`}>
          {index > 0 ? '; ' : null}
          {source.url ? (
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-current/30 underline-offset-2 hover:decoration-current"
            >
              {source.label}
            </a>
          ) : (
            source.label
          )}
          {source.year ? `, ${source.year}` : null}
        </span>
      ))}
    </p>
  )
}
