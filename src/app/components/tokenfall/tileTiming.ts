import type { PinnedCell } from './pinnedLayout'

export const RAIN_BUILD_SECONDS = 2
const PATTERN_START_MIN_SECONDS = 1
const PATTERN_START_RANGE = 1
const PATTERN_BUILD_SECONDS = 2

export function createTileTiming(random = Math.random) {
  const start = PATTERN_START_MIN_SECONDS + random() * PATTERN_START_RANGE
  const scheduled = new Map<string, number>()

  return {
    rain(size: number) {
      return Float32Array.from({ length: size }, () => random() * RAIN_BUILD_SECONDS)
    },
    pattern(cells: PinnedCell[]) {
      // Start with a tile from the top line so it survives a mobile reflow.
      const firstCandidates = scheduled.size === 0
        ? cells.filter(cell => cell.row === cells[0]?.row)
        : []
      const first = firstCandidates[Math.floor(random() * firstCandidates.length)]

      return cells.map(cell => {
        let at = scheduled.get(cell.id)
        if (at === undefined) {
          at = cell === first ? start : start + random() * PATTERN_BUILD_SECONDS
          scheduled.set(cell.id, at)
        }
        return { ...cell, at }
      })
    },
  }
}
