// On a wide screen, show the demo inside an iPad frame, with its documentation beside it. The demo runs in an iframe
// of this same page, so it gets a real 1210 px viewport. On a phone, or embedded in another site, it runs directly.
// Add ?frame=1 to keep the frame when embedded (given enough room), or ?frame=0 to turn it off.
const SCREEN = 'device-screen'

const frame = new URLSearchParams(location.search).get('frame')
const framed =
  frame !== '0' &&
  (window === window.top || frame === '1') &&
  matchMedia('(min-width: 700px) and (min-height: 500px)').matches

if (framed) {
  const { showDevice } = await import('./frame/device.js')
  showDevice(SCREEN)
} else {
  // Only our own frame draws a status bar over the page; other embeds need no room for one.
  if (window.name === SCREEN) document.documentElement.classList.add('in-frame')
  await import('./main.js')
}
