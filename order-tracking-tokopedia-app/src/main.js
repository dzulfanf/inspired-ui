import { AttributionControl } from 'maplibre-gl'
import './styles.css'
import { events, order } from './data/order.js'
import route from './data/route.json'
import { createMap } from './map/map.js'
import { createMarkers } from './map/markers.js'
import { measure, splitAt, statusAt } from './map/route-math.js'
import { createSimulation } from './map/simulation.js'
import { renderCourierCard } from './ui/courier-card.js'
import { icons } from './ui/icons.js'
import { renderStatusCard } from './ui/status-card.js'
import { renderTimeline } from './ui/timeline.js'

const $ = (selector) => document.querySelector(selector)

let noticeTimer
function notify(message) {
  $('#notice').textContent = message
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => ($('#notice').textContent = ''), 2500)
}

const setStatus = renderStatusCard($('#status-card'), order)
const setTimeline = renderTimeline($('#timeline'), events)
renderCourierCard($('#courier-card'), order.courier, notify)

$('#back').innerHTML = icons.back
$('#recenter').innerHTML = icons.locate
$('#back').addEventListener('click', () => notify('Ini demo, hanya ada halaman ini'))

const { map, ready, drawRoute } = createMap($('#map'))
map.addControl(new AttributionControl({ compact: false }), 'bottom-left')
const markers = createMarkers(map, order, route.at(-1))
const measured = measure(route)
// Leave room on the side the truck is heading to.
const truckX = route.at(-1)[0] > route[0][0] ? 0.28 : 0.72

// Camera: keep the truck at the same spot of the map until the visitor moves the map.
let following = true
let truckAt
function follow() {
  if (!following || !truckAt) return
  const { clientWidth, clientHeight } = map.getContainer()
  const { x, y } = map.project(truckAt)
  const dx = x - clientWidth * truckX
  const dy = y - clientHeight * 0.56
  if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) map.panBy([dx, dy], { duration: 0 })
}
for (const type of ['mousedown', 'touchstart', 'wheel']) map.on(type, () => (following = false))
// Arrow keys pan a focused map; stop following, or the camera snaps straight back.
map.getCanvas().addEventListener('keydown', (event) => {
  if (event.key.startsWith('Arrow')) following = false
})
// The sheet scrolls over the fixed map header, so bring a keyboard-focused control there into view.
$('#map-header').addEventListener('focusin', (event) => {
  if (event.target.matches(':focus-visible')) scrollTo({ top: 0, behavior: 'instant' })
})
$('#recenter').addEventListener('click', () => {
  following = true
  follow()
})

let routeReady = false
let lastProgress = 0
function update(progress) {
  lastProgress = progress
  const position = splitAt(measured, progress)
  const status = statusAt(progress)
  truckAt = position.point
  markers.moveTruck(position, progress)
  if (routeReady) drawRoute(position)
  setStatus(status)
  setTimeline(progress, status)
  follow()
}

// ?p=0.7 starts the truck at that point of the route; handy for screenshots.
const param = new URLSearchParams(location.search).get('p')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
const simulation = createSimulation(update, {
  paused: reducedMotion,
  start: param === null ? (reducedMotion ? 0.7 : undefined) : Number(param) || 0,
})

function labelToggle() {
  $('#toggle').innerHTML = simulation.paused ? icons.play : icons.pause
  $('#toggle').setAttribute('aria-label', simulation.paused ? 'Jalankan simulasi' : 'Jeda simulasi')
}
$('#toggle').addEventListener('click', () => {
  simulation.toggle()
  labelToggle()
})

labelToggle()
simulation.start()
ready.then(() => {
  routeReady = true
  drawRoute(splitAt(measured, lastProgress))
})

// The sheet reaches the status bar after scrolling about the height of the map.
const backdrop = $('.status-backdrop')
addEventListener('scroll', () => backdrop.toggleAttribute('data-visible', scrollY > 320), { passive: true })
