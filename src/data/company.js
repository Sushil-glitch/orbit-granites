const address = '334/1D2, Rasipalli, Achamangalam, Bargur Tk, Krishnagiri Dt, Tamil Nadu, Pin - 635108.'

export const company = {
  name: 'Orbit Granites',
  tagline: 'Trusted Wholesale Granite Manufacturers & Suppliers',
  subheadline:
    '15 Years of Excellence in Precision Granite Cutting & Bulk Supply for Showrooms Across South India and International Markets.',
  about:
    'With 15 years of proven industry experience, Orbit Granites is a dedicated granite processing and wholesale supply company. Operating from our cutting facility in Krishnagiri District, Tamil Nadu, we specialize in precision-cut Kuppam White and Kuppam Green granite slabs tailored for granite showrooms, wholesalers, and bulk buyers.',
  address,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  whatsapp: '919790255537',
  phones: [
    { tel: '+918300640889', label: '+91 83006 40889' },
    { tel: '+919443631889', label: '+91 94436 31889' },
  ],
  email: 'orbitgranite3688@gmail.com',
  // Supplied value. Please verify against the GST certificate (see README).
  gstin: '33AAEF08060G1ZD',
}

export const leadership = [
  {
    id: 'founder',
    name: '[Founder Name]',
    title: 'Founder',
    bio: 'Leadership profile pending confirmation. Update name, biography, and portrait in src/data/company.js.',
    photo: null,
  },
  {
    id: 'partner',
    name: '[Partner Name]',
    title: 'Partner',
    bio: 'Leadership profile pending confirmation. Update name, biography, and portrait in src/data/company.js.',
    photo: null,
  },
  {
    id: 'co-founder-md',
    name: '[Co-Founder & Managing Director Name]',
    title: 'Co-Founder & Managing Director',
    bio: 'Leadership profile pending confirmation. Update name, biography, and portrait in src/data/company.js.',
    photo: null,
  },
]

export const nav = [
  ['home', 'Home'],
  ['collections', 'Collections'],
  ['experience', 'Experience'],
  ['factory', 'Factory'],
  ['supply', 'Supply Network'],
  ['about', 'About'],
  ['contact', 'Contact'],
]
