import type { Metrics } from './field'
import { luminance, TILES } from './palette'
import type { PinnedCell } from './pinnedLayout'

const MIN_TILE_CONTRAST = 1.55
const palette = TILES.map(({ hex }) => {
  const rgb = Number.parseInt(hex.slice(1), 16)
  return {
    light: luminance(hex),
    r: (rgb >> 16) & 255,
    g: (rgb >> 8) & 255,
    b: rgb & 255,
  }
})

const choicesByMask = new Map<number, number[]>()

function colorChoices(mask: number) {
  const cached = choicesByMask.get(mask)
  if (cached) return cached

  const neighbors = palette.filter((_, tile) => mask & (1 << tile))
  const contrast = palette.map(({ light }) => Math.min(...neighbors.map(neighbor => (
    (Math.max(light, neighbor.light) + 0.05) / (Math.min(light, neighbor.light) + 0.05)
  ))))
  const threshold = Math.min(MIN_TILE_CONTRAST, Math.max(...contrast))
  const choices = palette.map((original, current) => {
    if (contrast[current] >= threshold) return current

    let closest = current
    let bestDistance = Infinity
    palette.forEach((candidate, index) => {
      if (contrast[index] < threshold) return
      const distance = (candidate.r - original.r) ** 2
        + (candidate.g - original.g) ** 2
        + (candidate.b - original.b) ** 2
      if (distance >= bestDistance) return
      bestDistance = distance
      closest = index
    })
    return closest
  })

  choicesByMask.set(mask, choices)
  return choices
}

export function neighborColors(metrics: Metrics, pinned: readonly PinnedCell[]) {
  const { cols, rows } = metrics
  const masks = new Map<number, number>()
  // Later overrides win when more than one configured tile shares a coordinate.
  const occupied = new Map(pinned.map(cell => [cell.row * cols + cell.column, cell]))

  for (const cell of occupied.values()) {
    const { column, row, tile } = cell
    for (const [x, y] of [[column - 1, row], [column + 1, row], [column, row - 1], [column, row + 1]]) {
      if (x < 0 || x >= cols || y < 0 || y >= rows) continue
      const index = y * cols + x
      if (occupied.has(index)) continue
      masks.set(index, (masks.get(index) ?? 0) | (1 << tile))
    }
  }

  return new Map(Array.from(masks, ([index, mask]) => [index, colorChoices(mask)]))
}
