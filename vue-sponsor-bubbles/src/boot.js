// On a wide screen, show the demo inside an iPad frame, with its documentation beside it. The demo runs in an iframe
// of this same page, so it gets a real 1210 px viewport. On a phone, or embedded in another site, it runs directly.
// Add ?frame=0 to turn the frame off.
const SCREEN = 'device-screen'

const framed =
  window === window.top &&
  matchMedia('(min-width: 700px) and (min-height: 500px)').matches &&
  new URLSearchParams(location.search).get('frame') !== '0'

if (framed) {
  const { showDevice } = await import('./frame/device.js')
  showDevice(SCREEN)
} else {
  // Only our own frame draws a status bar over the page; other embeds need no room for one.
  if (window.name === SCREEN) document.documentElement.classList.add('in-frame')
  await import('./main.js')
}
