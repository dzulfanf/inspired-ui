import { Marker } from 'maplibre-gl'
import { icons } from '../ui/icons.js'

// An original flat illustration, drawn facing left.
const truck = `
<svg viewBox="0 0 64 48" width="60" height="45" aria-hidden="true">
  <ellipse cx="34" cy="43" rx="28" ry="4" fill="#000" opacity=".14"/>
  <path d="M26 8l6-4h28v27l-6 5H26z" fill="#3f8f34"/>
  <path d="M26 8h28v28H26z" fill="#63b947"/>
  <path d="M26 8l6-4h28l-6 4z" fill="#8bd36a"/>
  <path d="M8 18h18v19H5V26z" fill="#4ea63c"/>
  <path d="M10 21h9v8H7v-2z" fill="#c9eefa"/>
  <path d="M4 33h50v5H4z" fill="#2f5d2b"/>
  <g fill="#22301f"><circle cx="15" cy="38" r="6"/><circle cx="43" cy="38" r="6"/></g>
  <g fill="#9fb59a"><circle cx="15" cy="38" r="2.5"/><circle cx="43" cy="38" r="2.5"/></g>
</svg>`

function element(html, className = '') {
  const el = document.createElement('div')
  el.className = className
  el.innerHTML = html
  return el
}

export function createMarkers(map, { destination, nextStop }, end) {
  const home = element(
    `<div class="map-bubble flex items-center gap-2">
       <span class="grid size-8 place-items-center rounded-full bg-primary text-white [&>svg]:size-5">${icons.home}</span>
       ${destination}
     </div>`,
    'destination-dot',
  )
  new Marker({ element: home }).setLngLat(end).addTo(map)

  const vehicle = element(
    `<div class="map-bubble"><span data-lead></span><br><span class="text-[#066e34]" data-next></span></div><div data-truck>${truck}</div>`,
  )
  vehicle.style.zIndex = '2'
  const label = vehicle.querySelector('[data-next]')
  const body = vehicle.querySelector('[data-truck]')
  const lead = vehicle.querySelector('[data-lead]')
  const homeLabel = home.querySelector('.map-bubble')
  const marker = new Marker({ element: vehicle }).setLngLat(end).addTo(map)

  return {
    moveTruck({ point, eastbound }, progress) {
      marker.setLngLat(point)
      body.style.scale = eastbound ? '-1 1' : '1 1'
      const arriving = progress >= 0.86
      lead.textContent = progress >= 1 ? 'Paket sudah tiba di' : 'Dalam perjalanan ke'
      label.textContent = arriving ? destination : nextStop
      // Both bubbles would overlap here, and the truck's already names the destination.
      homeLabel.hidden = arriving
    },
  }
}
