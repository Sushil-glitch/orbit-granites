export const CONFIRM = 'Ask us to confirm'

export const products = [
  {
    id: 'kuppam-white',
    name: 'Kuppam White',
    thickness: '20 mm',
    summary: 'Precision-cut Kuppam White slabs for granite showrooms and bulk buyers.',
    supply: 'Showroom and bulk slabs',
    character: 'Kuppam White granite',
    photo: 'kuppam-white',
    yardPhoto: 'kuppam-white-yard',
  },
  {
    id: 'kuppam-green',
    name: 'Kuppam Green',
    thickness: '20 mm',
    summary: 'Kuppam Green slabs with natural wave patterns, in various sizes and patterns.',
    supply: 'Various sizes and patterns',
    character: 'Natural wave patterns',
    photo: 'kuppam-green',
    yardPhoto: 'kuppam-green-yard',
  },
]

export const specs = (p) => [
  ['Thickness', p.thickness],
  ['Supply', p.supply],
  ['Character', p.character],
  ['Dimensions & finish', CONFIRM],
  ['Stock & delivery terms', CONFIRM],
]
