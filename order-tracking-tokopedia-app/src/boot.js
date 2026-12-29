// On a wide screen, show the app inside a phone frame. The app runs in an iframe of this same page, so it gets a real
// 402 px viewport. On a phone (or inside that iframe) it runs directly. Add ?frame=0 to turn the frame off.
const framed =
  window === window.top &&
  matchMedia('(min-width: 600px) and (min-height: 500px)').matches &&
  new URLSearchParams(location.search).get('frame') !== '0'

if (framed) {
  const { showDevice } = await import('./frame/device.js')
  showDevice()
} else {
  if (window !== window.top) document.documentElement.classList.add('in-frame')
  await import('./main.js')
}
