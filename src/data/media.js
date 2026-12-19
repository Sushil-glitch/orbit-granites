/*
 * Photo slots. To add a real photograph, save it as src/assets/photos/<slot>.webp
 * (jpg, jpeg and png also work). It replaces the labelled placeholder automatically.
 */
const files = import.meta.glob('../assets/photos/*.{webp,jpg,jpeg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const bySlot = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]),
)

const slot = (label, alt, width, height) => ({ label, alt, width, height })

const slots = {
  hero: slot('Hero: stone or factory photograph', 'Orbit Granites cutting shed, gantry crane, and slab stock yard in Krishnagiri', 1024, 767),
  about: slot('Cutting facility, Krishnagiri', 'Orbit Granites slab stock yard and cutting facility in Krishnagiri', 764, 1024),
  selection: slot('Stone selection', 'Raw granite quarry block selection and extraction for slab processing', 1024, 1024),
  cutting: slot('Precision cutting', 'Multi-blade circular saw cutting a raw Kuppam granite block into slabs', 764, 1024),
  polishing: slot('Surface processing and polishing', 'Orbit Granites team polishing a Kuppam Green granite slab on the rotary arm polishing bed', 898, 1024),
  inspection: slot('Slab inspection', 'Freshly cut granite slabs laid out across the yard for inspection and batch sorting', 1024, 786),
  dispatch: slot('Packaging and dispatch', 'Bundled Kuppam White and Kuppam Green slabs strapped with protective padding on a flatbed lorry', 768, 1024),
}

export const photo = (id) => ({ id, ...slots[id], src: bySlot[id] ?? null })

const leadershipFiles = import.meta.glob('../assets/leadership/*.{webp,jpg,jpeg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const leadershipById = Object.fromEntries(
  Object.entries(leadershipFiles).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]),
)
export const leadershipPhoto = (id) => leadershipById[id] ?? null
