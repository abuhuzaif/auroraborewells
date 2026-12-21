// All business details in one place – change here, updates everywhere.
export const SITE = {
  name: 'Aurora Borewells',
  fullName: 'Aurora Borewell Drillers',
  url: 'https://auroraborewells.in',
  phone: '919000545384', // with country code, no +
  phoneDisplay: '+91 90005 45384',
  email: 'auroraborewels@gmail.com',
  address: 'Gulmohar Park Colony, Serilingampally, Hyderabad',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Aurora+Borewell+Drillers+Gulmohar+Park+Colony+Serilingampally+Hyderabad',
  rating: '4.7',
  years: '27',
  hours: '6:00 AM – 10:00 PM', // working hours, every day
  hoursShort: '6 AM – 10 PM',
};

// Social media pages – shown as icons in the footer.
// An empty link hides that icon.
export const SOCIAL = [
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597833932935' },
  { name: 'Instagram', url: 'https://www.instagram.com/auroraborewels/' },
  { name: 'YouTube', url: 'https://www.youtube.com/channel/UCnm5bX_1F1RJ2l2fuGZOqbQ' },
];

export const SOCIAL_ICONS: Record<string, string> = {
  Facebook:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8z"/></svg>',
  Instagram:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="#fff" stroke="none"/></svg>',
  YouTube:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.7 4.7 12 4.7 12 4.7s-6.7 0-8.5.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 4.8 2.8 2.8 0 0 0 2 2c1.8.5 8.5.5 8.5.5s6.7 0 8.5-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-4.8zM9.8 15.1V8.9l5.6 3.1z"/></svg>',
};

export const waLink = (text = 'Hello Aurora Borewells, I need a borewell quote.') =>
  `https://wa.me/${SITE.phone}?text=${encodeURIComponent(text)}`;

export const ICONS: Record<string, string> = {
  // white icons on the navy tile
  drill:
    '<svg width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"><path d="M11 3h12v6H11z" fill="#fff"/><path d="M12 9h10v12l-5 10-5-10z"/><path d="M12 13l10 3M12 18l10 3"/></svg>',
  robo:
    '<svg width="38" height="34" viewBox="0 0 38 34" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"><path d="M22 3v14" /><path d="M19 3h6"/><path d="M3 17h22v8H3zM25 19h6l4 4v2H25z" fill="#fff"/><circle cx="9" cy="28" r="3" fill="#0a2a5e"/><circle cx="29" cy="28" r="3" fill="#0a2a5e"/></svg>',
  roof:
    '<svg width="36" height="34" viewBox="0 0 36 34" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"><path d="M3 16L18 4l15 12"/><path d="M8 13v17h20V13"/><path d="M15 30v-9h6v9" fill="#fff"/></svg>',
  wide:
    '<svg width="30" height="34" viewBox="0 0 30 34"><path d="M15 2C11 9 4 15 4 22a11 11 0 0 0 22 0C26 15 19 9 15 2z" fill="#fff"/><path d="M10 22a5 5 0 0 0 5 5" stroke="#0a2a5e" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',
  rebore:
    '<svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M30 14A13 13 0 0 0 7 10"/><path d="M6 4v7h7"/><path d="M6 22a13 13 0 0 0 23 4"/><path d="M30 32v-7h-7"/><path d="M18 11c-2 4-5 6-5 9a5 5 0 0 0 10 0c0-3-3-5-5-9z" fill="#fff" stroke="none"/></svg>',
};

// small blue icons for the card footers
export const TAG_ICONS: Record<string, string> = {
  home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#1463d6"><path d="M12 3L2 11h3v9h5v-6h4v6h5v-9h3z"/></svg>',
  city: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#1463d6"><path d="M3 21V7l6-3v17zM10 21V9h11v12zm2-9v2h2v-2zm4 0v2h2v-2zm-4 4v2h2v-2zm4 0v2h2v-2zM5 9v2h2V9zm0 4v2h2v-2z"/></svg>',
  roof: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0a2a5e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l9-9 9 9"/></svg>',
  drop: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#1463d6"><path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13z"/></svg>',
};

export const SERVICES = [
  { ic: 'drill', t: 'Borewell drilling', dia: '4.5" & 6.5"', d: 'New borewells for houses, apartments, farms and commercial sites, with casing and flushing after drilling.', tag: 'Residential & commercial', ti: 'home' },
  { ic: 'robo', t: 'Robo drilling 6.5"', dia: '6.5"', d: 'Compact Robo rig for 6.5" borewells where a big truck can’t reach – narrow lanes, compounds and cellars.', tag: 'Tight-access sites', ti: 'city' },
  { ic: 'roof', t: '4.5" drilling under roof', dia: '4.5"', d: 'Low-height rig that drills 4.5" borewells inside a building or under a roof slab, without breaking the structure.', tag: 'Indoor & under-roof', ti: 'roof' },
  { ic: 'wide', t: '6.5" drilling', dia: '6.5"', d: 'Standard 6.5" borewells for higher water demand – apartments, gated communities, schools and businesses.', tag: 'Higher water yield', ti: 'drop' },
  { ic: 'rebore', t: 'Old borewell rebore', dia: '4.5" & 6.5"', d: 'Borewell gone dry or low on water? We rebore your old borewell deeper to bring the water back. Call us to check if a rebore will work for your borewell.', tag: 'Revive a dry borewell', ti: 'drop' },
];

export const SIZES = [
  { h: '4.5 inch', sub: 'Smaller bore, smaller footprint', wide: false, bars: [['Water capacity', 45], ['Pump size', 45], ['Space needed', 35]] as [string, number][], pts: ['Independent houses and small buildings', 'Drilling under a roof or inside the building', 'Lower drilling cost'] },
  { h: '6.5 inch', sub: 'Wider bore for more water', wide: true, bars: [['Water capacity', 85], ['Pump size', 85], ['Space needed', 70]] as [string, number][], pts: ['Apartments, gated communities and commercial sites', 'Fits larger submersible pumps', 'Available with truck rig or Robo rig'] },
];

export const STEPS = [
  ['Call or WhatsApp', 'Tell us your location, property type and water needs.'],
  ['Site visit', 'We check access and space, and pick the right rig and bore size.'],
  ['Drilling', 'Our team drills, fits casing and flushes the borewell.'],
  ['Handover', 'You get a clean borewell ready for pump fitting, and the final bill.'],
];

export const WHY = [
  [`${SITE.years} years, ${SITE.rating} ★`, `Rated ${SITE.rating} on Justdial, with "Quick service" as the top mention.`],
  ['No agents', 'You deal with us directly – clear price, no middleman commission.'],
  ['Right rig for the site', 'Truck rig, Robo rig or low-height rig, depending on your space.'],
  ['Free quote', 'Call or WhatsApp and get a quote with no obligation.'],
];
