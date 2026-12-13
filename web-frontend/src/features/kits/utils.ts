/** Formats whole rupees with Indian digit grouping, e.g. 125000 -> "₹1,25,000". Pure and locale-free. */
export function formatRupees(value: number): string {
  const digits = Math.round(Math.abs(value)).toString()
  const lastThree = digits.slice(-3)
  const rest = digits.slice(0, -3)
  const grouped = rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',')},${lastThree}` : lastThree
  return `${value < 0 ? '-' : ''}₹${grouped}`
}

export function formatPriceBand(band: { min: number; max: number }): string {
  return `${formatRupees(band.min)} – ${formatRupees(band.max)}`
}

/** Side length of the stylised QR grid (a version-1 QR is 21 × 21 modules). */
export const QR_SIZE = 21
const FINDER = 7
const CENTRE_START = 8
const CENTRE_END = 12

function inFinderZone(x: number, y: number): boolean {
  const near = (v: number) => v <= FINDER
  const far = (v: number) => v >= QR_SIZE - FINDER - 1
  return (near(x) && near(y)) || (far(x) && near(y)) || (near(x) && far(y))
}

/**
 * Dark modules of a decorative, non-scannable QR-like pattern. Deterministic (an integer hash
 * of the coordinates, no randomness) so server and client render the same markup. Finder
 * squares are drawn separately; the centre is left clear for the brand mark.
 */
export function qrPatternModules(): ReadonlyArray<readonly [number, number]> {
  const modules: Array<readonly [number, number]> = []
  for (let y = 0; y < QR_SIZE; y += 1) {
    for (let x = 0; x < QR_SIZE; x += 1) {
      if (inFinderZone(x, y)) continue
      if (x >= CENTRE_START && x <= CENTRE_END && y >= CENTRE_START && y <= CENTRE_END) continue
      // Timing-pattern look on row and column 6.
      if (x === 6 || y === 6) {
        if ((x + y) % 2 === 0) modules.push([x, y])
        continue
      }
      let hash = (Math.imul(x + 1, 374761393) + Math.imul(y + 1, 668265263)) | 0
      hash = Math.imul(hash ^ (hash >>> 13), 1274126177)
      hash ^= hash >>> 16
      if ((hash & 255) < 120) modules.push([x, y])
    }
  }
  return modules
}
