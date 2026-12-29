import { Map, setWorkerUrl } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'

setWorkerUrl(workerUrl)

const line = (coordinates) => ({ type: 'Feature', geometry: { type: 'LineString', coordinates }, properties: {} })

/** Recolours the grey "positron" style to the blue and mint look of the original. */
function paint(map) {
  for (const { id, type } of map.getStyle().layers) {
    if (id === 'background') map.setPaintProperty(id, 'background-color', '#d9f2e3')
    else if (id === 'water') map.setPaintProperty(id, 'fill-color', '#83d7ea')
    else if (id === 'waterway') map.setPaintProperty(id, 'line-color', '#83d7ea')
    else if (id === 'park' || id === 'landcover_wood') map.setPaintProperty(id, 'fill-color', '#c3ebd2')
    else if (type === 'line' && id.startsWith('highway')) map.setPaintProperty(id, 'line-color', '#b4c3da')
  }
}

export function createMap(container) {
  const map = new Map({
    container,
    style: 'https://tiles.openfreemap.org/styles/positron',
    center: [107.6, -6.5],
    zoom: 7,
    minZoom: 5,
    dragRotate: false,
    pitchWithRotate: false,
    attributionControl: false,
  })
  map.touchZoomRotate.disableRotation()

  const ready = new Promise((resolve) => {
    // Not 'load': that waits for every tile, which a camera that keeps following the truck can postpone.
    map.once('style.load', () => {
      paint(map)
      const layout = { 'line-cap': 'round', 'line-join': 'round' }
      for (const [id, color] of [['travelled', '#86dfae'], ['remaining', '#00a85a']]) {
        map.addSource(id, { type: 'geojson', data: line([]) })
        map.addLayer({ id, type: 'line', source: id, layout, paint: { 'line-color': color, 'line-width': 7 } })
      }
      resolve()
    })
  })

  const drawRoute = ({ travelled, remaining }) => {
    map.getSource('travelled').setData(line(travelled))
    map.getSource('remaining').setData(line(remaining))
  }

  return { map, ready, drawRoute }
}
