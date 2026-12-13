import { cn } from '@/lib/utils'

import type { DemoStage } from '../../types'

interface DemoStepsProps {
  stages: readonly DemoStage[]
  current: number
  onSelect: (index: number) => void
}

/** Step bar under the phone. Each segment is a button that shows the end of that step. */
export function DemoSteps({ stages, current, onSelect }: DemoStepsProps) {
  const stage = stages[current]

  return (
    <div className="mx-auto mt-4 w-full max-w-[20rem]">
      <ol aria-label="Steps" className="flex gap-1.5">
        {stages.map((item, index) => (
          <li key={item.id} className="flex-1">
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-current={index === current ? 'step' : undefined}
              className="group flex h-6 w-full items-center rounded-full outline-offset-2"
            >
              <span
                className={cn(
                  'h-1.5 w-full rounded-full transition-colors duration-300 group-hover:bg-brand-400',
                  index < current && 'bg-brand-300',
                  index === current && 'bg-brand-600',
                  index > current && 'bg-brand-100',
                )}
              />
              <span className="sr-only">
                Step {index + 1}: {item.label}
              </span>
            </button>
          </li>
        ))}
      </ol>
      {stage ? (
        <p className="mt-1.5 min-h-[4.5rem] text-sm">
          <span className="block font-semibold text-foreground">
            <span className="text-brand-700 tabular-nums">
              {current + 1}/{stages.length}
            </span>{' '}
            · {stage.label}
          </span>
          <span className="mt-0.5 block text-muted-foreground">{stage.description}</span>
        </p>
      ) : null}
    </div>
  )
}
