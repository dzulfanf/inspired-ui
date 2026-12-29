const WEBSITE = 'https://www.dzulfan.dev'
export const REPO = 'https://github.com/dzulfanf/inspired-ui/tree/main/order-tracking-tokopedia-app'
const external = 'target="_blank" rel="noopener noreferrer"'

const heart = `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" role="img" aria-label="love"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>`

export const footer = `
  <footer class="site-footer">
    <p>© ${new Date().getFullYear()} · Built with ${heart} by <a href="${WEBSITE}" ${external}>dzulfan.dev</a></p>
    <ul>
      <li><a href="${REPO}" ${external}>Source code</a></li>
      <li><a href="${WEBSITE}" ${external}>Website</a></li>
    </ul>
  </footer>`
