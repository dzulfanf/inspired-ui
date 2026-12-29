# Order tracking (inspired by the Tokopedia app)

A recreation of the order tracking screen: a map with a moving truck, a delivery status card, courier details and a
timeline. Built with vanilla JavaScript, Vite, Tailwind CSS 4, [Basecoat UI](https://basecoatui.com/) (shadcn/ui
style for plain HTML, an independent project) and [MapLibre GL JS](https://maplibre.org/).

**Preview:** [dzulfan.dev/research-demos/order-tracking/index.html](https://www.dzulfan.dev/research-demos/order-tracking/index.html)

<img src="./screenshot.png" alt="Map with a truck on the way to Cirebon, above the delivery status, courier and timeline cards" width="320" />

## Run
```bash
npm install
npm run dev
npm test
```

## How it works
- **Live position is simulated.** The truck's place on the route is computed from the clock (one trip every two
  minutes), so every visitor sees the same position. There is no real courier or GPS behind it.
- The status, the bubbles and the timeline change as the truck gets close and arrives.
- The camera follows the truck until you move the map; the target button follows it again.
- There is a pause button, and with `prefers-reduced-motion` the simulation starts paused.
- Add `?p=0.7` to the URL to start at 70% of the route.
- On a wide screen the app is shown inside a drawn iPhone 18 Pro frame (402 x 874); add `?frame=0` to turn it off (also linked in the footer, for browser zoom). From 1100 px wide, the documentation sits to the right of the phone. Embedded in
  another site the app runs without the frame; add `?frame=1` to keep it.

## Map
- Tiles and style: [OpenFreeMap](https://openfreemap.org/), no API key. Data © OpenStreetMap contributors, schema
  © OpenMapTiles. Keep the attribution on the map visible.
- The route in `src/data/route.json` was computed once with the [OSRM](https://project-osrm.org/) demo server
  (`npm run route`), which is for reasonable, non-commercial use. The app does not call it.

## Disclaimer
An unofficial study project, not affiliated with Tokopedia or any courier. All names, numbers and tracking data are
made up. Icons are from [Lucide](https://lucide.dev/license) (ISC).
