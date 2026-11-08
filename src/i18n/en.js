export default {
  meta: {
    title: 'Sadyba — restaurant & hotel complex, Mykolaiv',
    description: 'Sadyba is a restaurant and hotel complex at the entrance to Mykolaiv. Home-style cooking, four halls, a mini-hotel and a children’s room.'
  },
  ui: {
    menu: 'Menu', close: 'Close', openMenu: 'Open menu', closeMenu: 'Close menu',
    sections: 'Site sections', langGroup: 'Мова / Language', showPhoto: 'Show photo {n}'
  },
  nav: { restoran: 'Restaurant', hotel: 'Hotel', podii: 'Events', diti: 'Children’s room', kontakty: 'Contacts' },
  phones: { booking: 'Reservations', info: 'Hotel & restaurant information' },

  hero: {
    eyebrow: 'Restaurant & hotel complex · Mykolaiv',
    title: 'A log house\nat the entrance\nto Mykolaiv',
    sub: 'Home-style cooking, four halls, a mini-hotel and a children’s room. Stop, rest, and carry on.',
    bookTable: 'Book a table',
    bookRoom: 'Book a room'
  },

  restaurant: {
    eyebrow: 'Sadyba Restaurant',
    title: 'A place where you\nneedn’t hurry',
    lead: 'The house of whole logs was built especially for Sadyba. Wooden furniture, greenery, the play of light and shade – everything recalls an old country house where guests are always welcome.',
    features: ['Home-style cooking', 'Summer terrace', 'Guarded parking', 'Free Wi-Fi'],
    alt: 'The Sadyba restaurant hall with wooden log columns'
  },

  halls: {
    eyebrow: 'Three halls and a summer terrace',
    title: 'A space of your own for every occasion',
    items: [
      { title: 'Hall 1', note: 'Capacity on request', alt: 'Hall 1 at Sadyba: tables with yellow tablecloths and log columns' },
      { title: 'Hall 2', note: 'Capacity on request', alt: 'Hall 2 at Sadyba: a large window, light curtains and flowers on the table' },
      { title: 'Hall 3', note: 'Capacity on request', alt: 'Hall 3 at Sadyba: wooden walls and tables' },
      { title: 'Summer terrace', note: 'Capacity on request', alt: 'The Sadyba summer terrace: a garden path, flowers and a fountain' }
    ]
  },

  takeaway: {
    eyebrow: 'Takeaway',
    title: 'Home cooking,\nto go',
    lead: 'We prepare home-style dishes to take away: come in, place your order, and pick it up whenever suits you.',
    offers: [
      { label: 'For families', figure: '3–4 days', text: 'Home cooking for several days ahead: breakfasts, lunches and dinners.' },
      { label: 'For banquets', figure: '10–80 guests', text: 'Dishes for a festive table — takeaway.' }
    ],
    stepsLabel: 'How it works',
    steps: ['Come in and order your dishes', 'Leave a deposit', 'Pick up whenever it suits you'],
    note: 'Please call to discuss the details of your order.',
    button: 'Order takeaway'
  },

  hotel: {
    eyebrow: 'Sadyba Mini-hotel',
    title: 'A stop on the way\n  to take a break',
    lead: 'Cozy rooms to get a good night’s sleep and recover before the journey ahead. Your car stays in guarded parking, and you enjoy your rest.',
    parking: 'Guarded parking',
    wifi: 'Wi-Fi',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    ratesLabel: 'Room rates · choose a room to see its photos',
    rooms: { triple: 'Triple room', single: 'Single room' },
    perNight: 'UAH / night',
    shown: 'Shown now',
    view: 'View photos',
    book: 'Book a room',
    photoAlt: '{room}, photo {n} of {total}',
    panelLabel: 'Photos: {room}'
  },

  events: {
    eyebrow: 'For life’s important moments',
    title: 'Your celebration – our commitment\n and hospitality.',
    lead: 'Tell us about your event, and we’ll arrange the hall, menu and program.',
    items: [
      { title: 'Weddings', text: 'A celebration indoors or under the open sky' },
      { title: 'Anniversaries', text: 'Among family and friends' },
      { title: 'Corporate banquets', text: 'Team gatherings around a festive table' },
      { title: 'Themed parties', text: 'Décor and music to match your mood' },
      { title: 'Children’s parties', text: 'Fun adventures with entertainers' }
    ],
    alt: 'A long festive table set in a Sadyba hall'
  },

  kids: {
    eyebrow: 'Sadyba for the whole family',
    title: 'Play for the kids.\nCoffee for you.',
    lead: 'While the grown-ups enjoy coffee and conversation, the children play under supervision in their own room. Everyone gets a little rest of their own.',
    feature: 'A separate children’s room',
    link: 'Learn about the children’s room',
    gallery: 'Photos of the children’s room',
    photoAlt: 'The Sadyba children’s room, photo {n} of {total}'
  },

  contacts: {
    eyebrow: 'Right on your route',
    title: 'On the road\nto Mykolaiv',
    lead: 'Sadyba is at the entrance to Mykolaiv, on the Odesa side. A convenient stop for lunch, a rest, or an overnight stay.',
    feature: 'Guarded parking',
    addressLabel: 'Exact address',
    address: 'Mykolaiv, Odeske Highway, 69/1',
    mapCaption: 'Your direction — our landmark',
    route: 'Get directions',
    open: 'Open in Google Maps',
    mapTitle: 'Map: location of Sadyba'
  },

  contacts2: {
    eyebrow: 'Plan your visit to Sadyba',
    title: 'Come for lunch.\nStay the night.',
    bookTable: 'Book a table',
    askRoom: 'Ask about a room',
    phones: 'Phones',
    hoursLabel: 'Opening hours',
    hours: 'Mon–Fri, Sat 9:00–18:00',
    addressLabel: 'Address',
    address: 'Odeske Highway, 69/1, Mykolaiv, Mykolaiv Region'
  },

  footer: {
    links: { restoran: 'Restaurant', hotel: 'Mini-hotel', podii: 'Events', diti: 'Children’s room', kontakty: 'Contacts' },
    tagline: 'Restaurant & hotel complex\nMykolaiv, Ukraine',
    copyright: '© Sadyba. The warmth you come back to.',
    dev: 'Website by: {name}',
    up: 'Sadyba — back to top',
    navLabel: 'Site footer'
  },

  modal: {
    single: 'Contact phone',
    text: 'To book a table or a room, or to get more information, please call this number.',
    textMulti: 'To book a table or a room, or to get more information, please call us.',
    hours: 'Open: {hours}',
    close: 'Close'
  }
}
