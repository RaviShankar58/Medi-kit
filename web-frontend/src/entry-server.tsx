import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'

import { App } from '@/app/App'
import { buildStructuredData } from '@/lib/structuredData'

/** Used only at build time by scripts/prerender.mjs to produce static HTML. */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

export function structuredData(): string {
  return JSON.stringify(buildStructuredData())
}
