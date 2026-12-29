// Run once to (re)generate src/data/route.json. The app itself never calls the routing server.
// Uses the OSRM demo server: reasonable, non-commercial use only, max 1 request per second.
import { writeFile } from 'node:fs/promises'

const stops = [
  [106.6319, -6.1783], // Tangerang
  [106.9896, -6.2383], // Bekasi
  [107.3076, -6.3015], // Karawang
  [108.3153, -6.4745], // Jatibarang
  [108.5523, -6.732], // Cirebon
]

const url = `https://router.project-osrm.org/route/v1/driving/${stops.join(';')}?overview=simplified&geometries=geojson`
const res = await fetch(url)
if (!res.ok) throw new Error(`OSRM ${res.status}`)
const { routes } = await res.json()
const coordinates = routes[0].geometry.coordinates

await writeFile(new URL('../src/data/route.json', import.meta.url), JSON.stringify(coordinates) + '\n')
console.log(`${coordinates.length} points, ${Math.round(routes[0].distance / 1000)} km`)
