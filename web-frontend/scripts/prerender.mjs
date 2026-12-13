/**
 * Static prerender (no server at runtime). Runs after the client and SSR builds:
 * renders <App /> to HTML and injects it, plus JSON-LD, into dist/index.html so that
 * crawlers and first paint get real content. The client then hydrates it.
 */
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const indexPath = `${root}dist/index.html`
const serverEntry = pathToFileURL(`${root}dist-ssr/entry-server.js`).href

const { render, structuredData } = await import(serverEntry)
const template = await readFile(indexPath, 'utf8')

if (!template.includes('<!--app-html-->') || !template.includes('<!--structured-data-->')) {
  throw new Error(
    'dist/index.html is missing the <!--app-html--> or <!--structured-data--> placeholder',
  )
}

const appHtml = render()
// Escape "<" so JSON content can never close the script element.
const jsonLd = structuredData().replace(/</g, '\\u003c')

const html = template
  .replace('<!--app-html-->', appHtml)
  .replace('<!--structured-data-->', `<script type="application/ld+json">${jsonLd}</script>`)

await writeFile(indexPath, html)
await rm(`${root}dist-ssr`, { recursive: true, force: true })
console.log(`Prerendered dist/index.html (${(Buffer.byteLength(html) / 1024).toFixed(1)} KiB)`)
