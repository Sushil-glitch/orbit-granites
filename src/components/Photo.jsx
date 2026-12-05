import { photo } from '../data/media.js'

/* Renders a real photograph when its slot is filled, otherwise a labelled placeholder. */
export default function Photo({ id, className = '', eager = false, label = true }) {
  const p = photo(id)
  if (p.src)
    return (
      <img src={p.src} alt={p.alt} width={p.width} height={p.height} draggable="false"
        loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async"
        className={`h-full w-full object-cover ${className}`} />
    )
  return (
    <div role="img" aria-label={`Photo pending: ${p.label}`}
      className={`pending flex h-full w-full items-center justify-center p-4 text-center ${className}`}>
      {label && (
        <span aria-hidden="true" className="max-w-[16rem] border border-champagne/40 bg-obsidian/80 px-4 py-3">
          <span className="block text-[0.6rem] font-bold uppercase tracking-[0.25em] text-champagne">Photo pending</span>
          <span className="mt-1 block font-display text-lg text-soft">{p.label}</span>
        </span>
      )}
    </div>
  )
}
