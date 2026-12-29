export function renderStatusCard(root, { eta: [from, to] }) {
  root.innerHTML = `
    <span class="badge h-auto border border-[#8fe0b4] bg-[#d8f5e5] px-3 py-1.5 text-base font-normal text-[#0b8a45]" data-status></span>
    <div class="text-right">
      <p class="text-sm text-muted-foreground">Estimasi tiba</p>
      <p class="text-2xl font-bold whitespace-nowrap text-[#047a80]">${from} - ${to}</p>
    </div>`
  const badge = root.querySelector('[data-status]')
  return (status) => (badge.textContent = status)
}
