import assert from 'node:assert/strict'
import { test } from 'node:test'
import { measure, progressAt, REST_MS, splitAt, statusAt, TRAVEL_MS } from './route-math.js'

const route = measure([[0, 0], [1, 0], [3, 0]])

test('splits by distance, not by point count', () => {
  const { point, travelled, remaining } = splitAt(route, 0.5)
  assert.deepEqual(point, [1.5, 0])
  assert.deepEqual(travelled, [[0, 0], [1, 0], [1.5, 0]])
  assert.deepEqual(remaining, [[1.5, 0], [3, 0]])
})

test('clamps to both ends', () => {
  assert.deepEqual(splitAt(route, -1).point, [0, 0])
  assert.deepEqual(splitAt(route, 2).point, [3, 0])
})

test('travels, rests at the destination, then starts over', () => {
  assert.equal(progressAt(TRAVEL_MS / 2), 0.5)
  assert.equal(progressAt(TRAVEL_MS + REST_MS / 2), 1)
  assert.equal(progressAt(TRAVEL_MS + REST_MS), 0)
})

test('status follows progress', () => {
  assert.equal(statusAt(0.5), 'Sedang transit')
  assert.equal(statusAt(0.9), 'Hampir sampai')
  assert.equal(statusAt(1), 'Paket tiba')
})
