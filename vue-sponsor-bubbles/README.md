# Become a Sponsor: liquid bubble animation (Vue 3)

A recreation of the sponsor section on the **Welcome to Vue** page of the
[Vue (Official) VS Code extension](https://github.com/vuejs/language-tools): sponsors rise through the
page as bubbles that pinch off a liquid "Become a sponsor" button.

**Preview:** [dzulfan.dev/research-demos/vue-sponsor-bubbles/index.html](https://www.dzulfan.dev/research-demos/vue-sponsor-bubbles/index.html)

## Run
```bash
npm install
npm run dev
```

## How it works
- `src/lib/bubbles.js`: the engine. Each bubble is a Web Animations API animation with precomputed keyframes
  (path, stretch, wobble, fade). Bubble *n* leaves the button at `n * 1100 ms` of UTC time and everything about it
  is derived from `n`, so every visitor sees the same bubbles.
- The liquid look is an SVG filter (`#liquid`: blur, then a hard alpha threshold) on the `#goo` layer, which holds
  the pill behind the button, the drop that travels with each bubble, and the neck between them.
- Three tiers by sponsor `size`: plain, coloured ring, and a turning ring with halo and name.
  Hovering a bubble slows it to a stop.
- `src/data/sponsors.js` generates **placeholder sponsors** (letter avatars). Replace it with your own list of
  `{ name, url, src, size }` objects.
- Honors `prefers-reduced-motion` (the engine does not start).
- On a wide screen the demo is shown inside a drawn iPad frame (1210 x 834) with its documentation beside it; add
  `?frame=0` to turn the frame off (also linked in the footer, for browser zoom). On a phone, or embedded in another site, it runs directly; add `?frame=1` to keep
  the frame when embedded.

## Credits
The engine (`src/lib/bubbles.js`) and the styles are ported from
[`extensions/vscode/welcome`](https://github.com/vuejs/language-tools/tree/master/extensions/vscode/welcome) in
`vuejs/language-tools`, MIT License, Copyright (c) 2021-present Johnson Chu. This is an unofficial demo and is not
affiliated with the Vue team.
