import { progressAt, TRAVEL_MS } from './route-math.js'

/**
 * Calls `onTick(progress)` on every frame while running.
 * Pausing freezes the position; resuming carries on from there.
 */
export function createSimulation(onTick, { paused = false, start } = {}) {
  let offset = start === undefined ? 0 : timeFor(start) - Date.now()
  let frozenAt = paused ? Date.now() + offset : null
  let frame = 0

  function timeFor(progress) {
    return progress * TRAVEL_MS
  }

  const tick = () => {
    onTick(progressAt(frozenAt ?? Date.now() + offset))
    if (frozenAt === null) frame = requestAnimationFrame(tick)
  }

  return {
    start: tick,
    get paused() {
      return frozenAt !== null
    },
    toggle() {
      if (frozenAt === null) {
        frozenAt = Date.now() + offset
        cancelAnimationFrame(frame)
      } else {
        offset = frozenAt - Date.now()
        frozenAt = null
        tick()
      }
    },
  }
}
