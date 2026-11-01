export const site = {
  name: 'Садиба',
  phones: [
    { id: 'booking', display: '+38 (066) 288-54-90', tel: '+380662885490' },
    { id: 'info', display: '+38 (095) 124-97-31', tel: '+380951249731' }
  ]
}

export const activePhones = site.phones.filter((p) => p.tel)

export const phone = site.phones[0].display
export const phoneTel = site.phones[0].tel 

export const nav = [
  { key: 'restoran', href: '#restoran' },
  { key: 'hotel', href: '#hotel' },
  { key: 'podii', href: '#podii' },
  { key: 'diti', href: '#diti' },
  { key: 'kontakty', href: '#kontakty' }
]
