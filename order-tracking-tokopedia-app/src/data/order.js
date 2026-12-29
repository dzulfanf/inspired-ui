// Every value here is made up. Do not put real tracking numbers, names or phone numbers in this repo.
export const order = {
  eta: ['30 Des', '31 Des'],
  courier: {
    company: 'Kurir Demo Express',
    trackingNumber: 'DEMO0000000001',
    name: 'Budi Contoh',
    phone: '+62 800-0000-0000',
  },
  destination: 'Kota Semarang',
  nextStop: 'Kota Pekalongan',
}

// `at` is the point on the route (0 to 1) from which an event is shown.
export const events = [
  { at: 0, text: 'Mobil telah sampai', place: 'TANGERANG', time: '29 Des 2026 • 05:12 WIB' },
  { at: 0, text: 'Paket telah tiba di pusat penyortiran di Tangerang, Kota Tangerang.', place: 'TANGERANG', time: '29 Des 2026 • 05:36 WIB' },
  { at: 0, text: 'Paket telah meninggalkan pusat penyortiran di Tangerang, Kota Tangerang.', place: 'TANGERANG', time: '29 Des 2026 • 07:04 WIB' },
  { at: 0, text: 'Mobil telah diberangkatkan', place: 'TANGERANG', time: '29 Des 2026 • 07:11 WIB' },
  { at: 0.86, text: 'Paket telah tiba di Pekalongan Barat, Kota Pekalongan.', place: 'PEKALONGAN', time: '30 Des 2026 • 08:20 WIB' },
  { at: 0.9, text: 'Paket sedang dibawa kurir ke alamat tujuan.', place: 'PEKALONGAN', time: '30 Des 2026 • 09:45 WIB' },
  { at: 1, text: 'Paket telah diterima.', place: 'SEMARANG', time: '30 Des 2026 • 13:05 WIB' },
]
