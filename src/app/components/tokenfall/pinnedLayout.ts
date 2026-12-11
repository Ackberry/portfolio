import type { Metrics } from './field'
import { TILES } from './palette'

export const NAME = 'Deep Akbari'
export const ROLE = 'CS @ USF.'
export const INCOMING = 'Incoming @ Microsoft.'
export const INTRO_TEXT = 'Interested in backend, infra and AI.'

type TileRun = {
  row: number
  column: number
  text: string
  color: 'pine' | 'bone' | 'moss'
  href?: '/projects' | '/experience'
}

// Coordinates are relative to the grid anchor. A one-letter run pins one cell.
const RUNS: readonly TileRun[] = [
  { row: 0, column: -5, text: NAME.toUpperCase(), color: 'pine' },
  { row: 2, column: -4, text: ROLE.toUpperCase(), color: 'bone' },
  { row: 3, column: -10, text: INCOMING.toUpperCase(), color: 'bone' },
]

const INTRO: readonly TileRun[] = [
  { row: 4, column: -18, text: INTRO_TEXT.toUpperCase(), color: 'bone' },
]

const NARROW_INTRO: readonly TileRun[] = [
  { row: 4, column: -11, text: 'INTERESTED IN BACKEND,', color: 'bone' },
  { row: 5, column: -6, text: 'INFRA AND AI.', color: 'bone' },
]

const LINKS: readonly TileRun[] = [
  { row: 6, column: -9, text: 'PROJECTS', color: 'moss', href: '/projects' },
  { row: 6, column: 0, text: 'EXPERIENCE', color: 'moss', href: '/experience' },
]

type TileOverride = {
  row: number
  column: number
  letter: string
  color: TileRun['color']
}

// Individual overrides use zero-based coordinates from the top left of the canvas.
// Example: { row: 6, column: 12, letter: 'A', color: 'bone' }
const TILE_OVERRIDES: readonly TileOverride[] = []

export const PINNED_GLYPHS = [...RUNS, ...INTRO, ...NARROW_INTRO, ...LINKS].map(run => run.text).join('')
  + TILE_OVERRIDES.map(tile => tile.letter).join('')

export type PinnedCell = {
  id: string
  column: number
  row: number
  glyph: string
  tile: number
}

export function pinnedLayout(metrics: Metrics) {
  const anchorColumn = Math.floor(metrics.cols / 2)
  const visibleRows = Math.floor(metrics.h / metrics.cellH)
  const narrow = metrics.cols < INTRO_TEXT.length
  const anchorRow = Math.max(0, Math.floor((visibleRows - (narrow ? 8 : 7)) / 2))
  const runs = [...RUNS, ...(narrow ? NARROW_INTRO : INTRO), ...LINKS]
  const cells: PinnedCell[] = []
  const links = []

  for (const run of runs) {
    const column = anchorColumn + run.column
    const row = anchorRow + run.row + (narrow && run.href ? 1 : 0)
    const tile = TILES.findIndex(candidate => candidate.name === run.color)
    const glyphs = Array.from(run.text)

    glyphs.forEach((glyph, index) => {
      const x = column + index
      if (x >= 0 && x < metrics.cols) cells.push({ id: `${run.text}:${index}`, column: x, row, glyph, tile })
    })

    if (run.href) {
      links.push({
        href: run.href,
        left: Math.max(column, 0) * metrics.cellW,
        top: row * metrics.cellH,
        width: (Math.min(column + glyphs.length, metrics.cols) - Math.max(column, 0)) * metrics.cellW,
        height: metrics.cellH,
      })
    }
  }

  for (const { row, column, letter, color } of TILE_OVERRIDES) {
    if (row < 0 || row >= visibleRows || column < 0 || column >= metrics.cols) continue
    const tile = TILES.findIndex(candidate => candidate.name === color)
    cells.push({ id: `override:${row}:${column}`, column, row, glyph: letter, tile })
  }

  return { cells, links }
}
