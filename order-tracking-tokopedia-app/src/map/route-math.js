// Plain geometry and timing, no DOM, so it can be tested with `node --test`.
export const TRAVEL_MS = 120_000
export const REST_MS = 6_000

/** Progress along the route (0 to 1) at a moment in time. The same clock gives every visitor the same position. */
export function progressAt(time) {
  return Math.min(1, (time % (TRAVEL_MS + REST_MS)) / TRAVEL_MS)
}

export function measure(coordinates) {
  const shrink = Math.cos((coordinates[0][1] * Math.PI) / 180)
  const lengths = [0]
  for (let i = 1; i < coordinates.length; i++) {
    const [x1, y1] = coordinates[i - 1]
    const [x2, y2] = coordinates[i]
    lengths.push(lengths[i - 1] + Math.hypot((x2 - x1) * shrink, y2 - y1))
  }
  return { coordinates, lengths, total: lengths.at(-1) }
}

/** Splits a measured route at `progress`. */
export function splitAt({ coordinates, lengths, total }, progress) {
  const distance = Math.min(Math.max(progress, 0), 1) * total
  let i = 1
  while (i < lengths.length - 1 && lengths[i] < distance) i++
  const [x1, y1] = coordinates[i - 1]
  const [x2, y2] = coordinates[i]
  const share = (distance - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1)
  const point = [x1 + (x2 - x1) * share, y1 + (y2 - y1) * share]
  return {
    point,
    eastbound: x2 > x1,
    travelled: [...coordinates.slice(0, i), point],
    remaining: [point, ...coordinates.slice(i)],
  }
}

export function statusAt(progress) {
  if (progress >= 1) return 'Paket tiba'
  if (progress >= 0.86) return 'Hampir sampai'
  return 'Sedang transit'
}
