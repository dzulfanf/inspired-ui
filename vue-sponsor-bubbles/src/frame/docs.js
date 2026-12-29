import { REPO } from './footer.js'

const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`
const UPSTREAM = 'https://github.com/vuejs/language-tools/tree/master/extensions/vscode/welcome'

// Written for visitors of the demo. Keep it in step with the README.
export const docs = `
  <article class="docs">
    <p class="eyebrow">Inspired UI</p>
    <h1>Vue sponsor bubbles</h1>
    <p class="lead">Sponsors rise through the page as bubbles that pinch off a liquid button. A recreation of the welcome
      page of the Vue (Official) VS Code extension.</p>

    <ul class="stack" aria-label="Stack">
      <li>Vue 3</li><li>Vite</li><li>Web Animations API</li><li>SVG filters</li>
    </ul>

    <h2>Try it</h2>
    <ul>
      <li>Scroll to the bottom to watch bubbles swell out of the button and break free.</li>
      <li>Hover a bubble: it slows to a stop. Click it to open the sponsor's link.</li>
      <li>Pause or play the bubbles with the button at the bottom right.</li>
    </ul>

    <h2>The liquid</h2>
    <p>An SVG filter blurs a layer and then applies a hard threshold to its alpha channel, so shapes that are close flow
      into each other. The layer holds the pill behind the button, a drop that travels with each bubble, and the neck
      between them.</p>
    <pre><code>&lt;feGaussianBlur stdDeviation="11" /&gt;
&lt;!-- alpha' = 26 * alpha - 11 --&gt;
&lt;feColorMatrix values="... 0 0 0 26 -11" /&gt;</code></pre>

    <h2>The same bubbles for everyone</h2>
    <p>Bubble <em>n</em> leaves the button at <code>n × 1100 ms</code> of UTC time, and who it is and how it travels are
      computed from <em>n</em> alone. Each one is a Web Animations API animation with precomputed keyframes.</p>

    <h2>Sponsors</h2>
    <p>The sponsors here are placeholders with letter avatars. A sponsor's size picks one of three styles: plain,
      coloured ring, or a turning ring with a halo and name.</p>

    <h2>Accessibility</h2>
    <p>The bubbles can be paused, and they start paused when you prefer reduced motion.</p>

    <h2>Run it locally</h2>
    <pre><code>git clone https://github.com/dzulfanf/inspired-ui.git
cd inspired-ui/vue-sponsor-bubbles
npm install
npm run dev</code></pre>
    <p>${link(REPO, 'Read the source')}</p>

    <p class="fine-print">The engine and styles are ported from ${link(UPSTREAM, 'vuejs/language-tools')}, MIT License,
      Copyright (c) 2021-present Johnson Chu. This is an unofficial demo and is not affiliated with the Vue team.</p>
  </article>`
