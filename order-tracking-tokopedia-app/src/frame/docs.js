import { REPO } from './footer.js'

// Written for visitors of the demo. Keep it in step with the README.
export const docs = `
  <article class="docs">
    <p class="eyebrow">Inspired UI</p>
    <h1>Order tracking</h1>
    <p class="lead">A recreation of the order tracking screen in the Tokopedia app, built without a UI framework.</p>

    <ul class="stack" aria-label="Stack">
      <li>Vanilla JS</li><li>Vite</li><li>Tailwind CSS 4</li><li>Basecoat UI</li><li>MapLibre GL JS</li>
    </ul>

    <h2>Try it</h2>
    <ul>
      <li>Drag the map, then press the target button to follow the truck again.</li>
      <li>Pause and resume the trip with the button at the top right.</li>
      <li>Scroll the panel over the map, and copy the tracking number.</li>
      <li>Jump to a point of the route with <code>?p=0.9</code> in the URL.</li>
    </ul>

    <h2>How the live position works</h2>
    <p>There is no courier or GPS. The truck's place on the route is computed from the clock, one trip every two minutes,
      so every visitor sees it at the same spot.</p>
    <pre><code>progress = min(1, (now % 126 s) / 120 s)
point    = the route at progress × total length</code></pre>
    <p>The route is split at that point into a travelled and a remaining line. Status, bubbles and timeline follow the
      same number.</p>

    <h2>Map</h2>
    <p>Tiles come from <a href="https://openfreemap.org/" target="_blank" rel="noopener noreferrer">OpenFreeMap</a>, with
      no API key, and are recoloured in the browser. The route was computed once with OSRM and saved as a file, so no
      routing server is called while you watch.</p>

    <h2>Accessibility</h2>
    <p>The simulation can be paused, starts paused when you prefer reduced motion, and the buttons work from the
      keyboard.</p>

    <h2>Run it locally</h2>
    <pre><code>git clone https://github.com/dzulfanf/inspired-ui.git
cd inspired-ui/order-tracking-tokopedia-app
npm install
npm run dev</code></pre>
    <p><a href="${REPO}" target="_blank" rel="noopener noreferrer">Read the source</a></p>

    <p class="fine-print">Unofficial study project, not affiliated with Tokopedia or any courier. All names, numbers and
      tracking data are made up.</p>
  </article>`
