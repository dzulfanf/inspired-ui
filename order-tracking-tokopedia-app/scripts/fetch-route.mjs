// Run once to (re)generate src/data/route.json. The app itself never calls the routing server.
// Uses the OSRM demo server: reasonable, non-commercial use only, max 1 request per second.
import { writeFile } from 'node:fs/promises'

const stops = [
  [111.5239, -7.6298], // Madiun
  [110.4203, -6.9932], // Semarang
  [109.6753, -6.8886], // Pekalongan
  [109.1402, -6.8694], // Tegal
  [108.5705, -6.7222], // Lemahwungkuk, Cirebon
  [108.4835, -6.9759], // Kuningan
]

const url = `https://router.project-osrm.org/route/v1/driving/${stops.join(';')}?overview=simplified&geometries=geojson`
const res = await fetch(url)
if (!res.ok) throw new Error(`OSRM ${res.status}`)
const { routes } = await res.json()
const coordinates = routes[0].geometry.coordinates

await writeFile(new URL('../src/data/route.json', import.meta.url), JSON.stringify(coordinates) + '\n')
console.log(`${coordinates.length} points, ${Math.round(routes[0].distance / 1000)} km`)
