/** Returns an update function; the list is rebuilt only when the number of visible events or the title changes. */
export function renderTimeline(root, events) {
  let shown = ''

  return (progress, status) => {
    const visible = events.filter((event) => event.at <= progress).reverse()
    const key = `${status}:${visible.length}`
    if (key === shown) return
    shown = key

    const row = (dot, body) => `
      <li class="relative pb-6 pl-8 last:pb-0 before:absolute before:top-3 before:-bottom-3 before:left-[5px] before:w-1 before:bg-[#eef0f2] last:before:hidden">
        <span class="absolute top-2 left-[3px] size-2 rounded-full ${dot}"></span>${body}
      </li>`

    root.innerHTML = `<ol>
      ${row('bg-primary', `<h2 class="text-lg font-bold">${status}</h2>`)}
      ${visible
        .map((event, i) =>
          row(
            i === 0 ? 'bg-primary' : 'bg-[#8a8f96]',
            `<div class="${i === 0 ? '' : 'text-muted-foreground'}">
               <p>${event.text}</p>
               <p class="mt-2 text-sm">${event.place}, ${event.time}</p>
             </div>`,
          ),
        )
        .join('')}
    </ol>`
  }
}
