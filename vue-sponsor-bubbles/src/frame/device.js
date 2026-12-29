import '@fontsource-variable/geist'
import './device.css'
import { docs } from './docs.js'
import { footer } from './footer.js'

// iPad Pro 11-inch viewport, landscape.
const WIDTH = 1210
const HEIGHT = 834
const BEZEL = 24
// Space kept above and below the tablet; the documentation uses the same margin.
const GAP = 40
const MAX_SCALE = 0.85

const wifi = `<svg viewBox="0 0 16 12" width="14" height="11" fill="currentColor"><path d="M8 12 5.6 9.1a3.7 3.7 0 0 1 4.8 0zM3.6 6.7 2 4.8a9.4 9.4 0 0 1 12 0l-1.6 1.9a6.9 6.9 0 0 0-8.8 0z"/></svg>`
const battery = `<svg viewBox="0 0 27 13" width="24" height="12" fill="currentColor"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="16" height="9" rx="2"/><path d="M25 4.5c1 .3 1.6 1 1.6 2s-.6 1.7-1.6 2z" opacity=".4"/></svg>`

export function showDevice(screenName) {
  document.documentElement.classList.add('device-page')
  document.body.innerHTML = `
    <main class="stage">
      <div class="device-column">
        <div class="device">
          <span class="side-button power"></span><span class="side-button volume-up"></span>
          <span class="side-button volume-down"></span><span class="camera"></span>
          <div class="screen">
            <iframe name="${screenName}" title="Vue sponsor bubbles (demo)"></iframe>
            <div class="status-bar" aria-hidden="true"><span data-clock></span><span class="status-icons">${wifi}${battery}</span></div>
            <div class="home-indicator" aria-hidden="true"></div>
          </div>
        </div>
      </div>${docs}
    </main>${footer}`

  // The page inside must not draw a frame of its own, also when this one was asked for with ?frame=1.
  const screen = new URL(location.href)
  screen.searchParams.set('frame', '0')
  document.querySelector('iframe').src = screen.href

  const device = document.querySelector('.device')
  const column = document.querySelector('.device-column')
  const fit = () => {
    device.style.scale = Math.min(
      MAX_SCALE,
      (column.clientWidth - 32) / (WIDTH + 2 * BEZEL),
      (column.clientHeight - 2 * GAP) / (HEIGHT + 2 * BEZEL),
    )
  }
  // The column changes size with the window and when the fonts and documentation arrive.
  new ResizeObserver(fit).observe(column)

  const clock = document.querySelector('[data-clock]')
  const tick = () => {
    const now = new Date()
    clock.textContent = `${String(now.getHours()).padStart(2, '0')}.${String(now.getMinutes()).padStart(2, '0')}`
  }
  tick()
  setInterval(tick, 5_000)
}
