const WEBSITE = 'https://www.dzulfan.dev'
export const REPO = 'https://github.com/dzulfanf/inspired-ui/tree/main/order-tracking-tokopedia-app'
const external = 'target="_blank" rel="noopener noreferrer"'

const heart = `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" role="img" aria-label="love"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>`

// GitHub mark from Primer Octicons (MIT); globe from Lucide (ISC).
const github = `<svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.780-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.020-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.060 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.070-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>`
const globe = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`

// The frame is scaled to the window, which cancels browser zoom. This is the same app at its real size.
const unframed = new URL(location.href)
unframed.searchParams.set('frame', '0')

export const footer = `
  <footer class="site-footer">
    <p>© ${new Date().getFullYear()} · Built with ${heart} by <a href="${WEBSITE}" ${external}>dzulfan.dev</a></p>
    <a class="unframed-link" href="${unframed.href}">View without frame</a>
    <ul>
      <li><a href="${REPO}" ${external} aria-label="Source code on GitHub" title="Source code">${github}</a></li>
      <li><a href="${WEBSITE}" ${external} aria-label="Website dzulfan.dev" title="Website">${globe}</a></li>
    </ul>
  </footer>`
