import { icons } from './icons.js'

export function renderCourierCard(root, { company, trackingNumber, name, phone }, notify) {
  root.innerHTML = `
    <div class="flex items-center justify-between gap-3">
      <div>
        <p class="flex items-center gap-2"><span class="rounded border px-1 text-[10px] font-bold text-red-600">DEMO</span>${company}</p>
        <p class="mt-1 flex items-center gap-1 text-base font-bold min-[380px]:text-lg">
          ${trackingNumber}
          <button type="button" class="btn [&>svg]:size-4" data-variant="ghost" data-size="icon-sm" data-copy aria-label="Salin nomor resi">${icons.copy}</button>
        </p>
      </div>
      <button type="button" class="btn shrink-0 text-sm text-muted-foreground min-[380px]:text-base" data-variant="outline" data-size="lg" data-report>Ajukan laporan</button>
    </div>
    <div class="flex items-center justify-between gap-3">
      <div>
        <p class="font-bold">${name}</p>
        <p class="text-muted-foreground">${phone}</p>
      </div>
      <button type="button" class="btn [&>svg]:size-5" data-variant="outline" data-size="icon-lg" data-call aria-label="Telepon kurir">${icons.phone}</button>
    </div>`

  root.querySelector('[data-copy]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(trackingNumber)
      notify('Nomor resi disalin')
    } catch {
      notify('Tidak bisa menyalin di browser ini')
    }
  })
  root.querySelector('[data-report]').addEventListener('click', () => notify('Ini demo, laporan tidak dikirim'))
  root.querySelector('[data-call]').addEventListener('click', () => notify('Ini demo, nomornya tidak nyata'))
}
