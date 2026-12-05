import { Gem, Layers, Store, Truck, Globe } from 'lucide-react'

export const highlights = [
  [Gem, '15 Years of Industry Experience', 'Extensive experience in granite block cutting, processing, and reliable wholesale supply.'],
  [Layers, 'Product Specialization', 'Focused on precision-cut Kuppam White and Kuppam Green granite slabs in bulk quantities.'],
  [Store, 'Showroom Supply', 'Dedicated B2B supply partner serving granite showrooms, dealers, and bulk buyers.'],
  [Truck, 'Multi-State Domestic Network', 'Regular, timely slab deliveries across Tamil Nadu, Andhra Pradesh, Karnataka, and Kerala.'],
  [Globe, 'International Exports', 'Proven export capability with shipments delivered to Sri Lanka; open to international buyers and export enquiries.'],
]

export const chapters = [
  ['selection', 'Stone selection', 'The work begins with the stone itself: choosing material for Kuppam White and Kuppam Green slab supply.'],
  ['cutting', 'Precision cutting', 'Granite blocks are cut into slabs. Our product range is supplied at 20 mm thickness.'],
  ['polishing', 'Surface processing and polishing', 'Slab surfaces are processed and polished. Tell us the finish you need and we will confirm what we can supply.'],
  ['inspection', 'Inspection', 'Slabs are looked over before they move on to packing. Ask us about any check your order needs.'],
  ['dispatch', 'Packaging and dispatch', 'Slabs are prepared and sent out to showrooms and bulk buyers. Delivery terms are confirmed with each enquiry.'],
]

// Schematic positions only: not geographic coordinates and not shipping routes.
export const origin = { name: 'Krishnagiri District', x: 245, y: 215 }
export const destinations = [
  { name: 'Andhra Pradesh', x: 330, y: 85, note: 'Domestic slab deliveries' },
  { name: 'Karnataka', x: 95, y: 120, note: 'Domestic slab deliveries' },
  { name: 'Kerala', x: 90, y: 340, note: 'Domestic slab deliveries' },
  { name: 'Tamil Nadu', x: 255, y: 320, note: 'Domestic slab deliveries; home of our cutting facility' },
  { name: 'Sri Lanka', x: 405, y: 420, note: 'Export shipments delivered' },
]

export const gallery = [
  ['stock-yard', 'Stock yard', 'lg:col-span-8 aspect-[16/11]'],
  ['crane', 'Crane handling', 'lg:col-span-4 aspect-[3/4]'],
  ['cutting', 'Cutting', 'lg:col-span-4 aspect-[4/5]'],
  ['polishing', 'Polishing', 'lg:col-span-4 aspect-[4/5]'],
  ['inspection', 'Inspection', 'lg:col-span-4 aspect-[4/5]'],
  ['premises', 'Premises', 'lg:col-span-7 aspect-[16/10]'],
  ['dispatch', 'Dispatch', 'lg:col-span-5 aspect-[10/9]'],
]
