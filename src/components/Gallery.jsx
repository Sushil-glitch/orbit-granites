import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gallery } from '../data/content.js'
import { photo } from '../data/media.js'
import { useDialog } from '../lib/useDialog.js'
import Heading from './Heading.jsx'
import MaskImage from './MaskImage.jsx'
import Photo from './Photo.jsx'

const control = 'inline-flex size-12 items-center justify-center border border-soft/40 hover:border-champagne'

export default function Gallery() {
  const [open, setOpen] = useState(null)
  const step = (d) => setOpen((i) => (i + d + gallery.length) % gallery.length)
  const dialog = useDialog(open !== null, () => setOpen(null), (e) => {
    if (e.key === 'ArrowLeft') step(-1)
    if (e.key === 'ArrowRight') step(1)
  })

  return (
    <section id="gallery" data-nav="factory" aria-labelledby="gallery-title" className="section bg-charcoal">
      <div data-page className="wrap">
        <Heading id="gallery-title" eyebrow="Facility gallery" title="Where the slabs are made ready.">
          Stock yard, cutting, polishing, handling and dispatch. Select a frame to view it larger.
        </Heading>
        <ul className="mt-14 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {gallery.map(([id, caption, layout], i) => (
            <li key={id} className={`${layout.replace(/aspect-\S+/, '')} ${i === 0 ? 'sm:col-span-2' : ''}`}>
              <figure>
                <button type="button" onClick={() => setOpen(i)} aria-label={`View ${caption} larger`} className="block w-full">
                  <MaskImage hover className={layout.match(/aspect-\S+/)[0]}><Photo id={id} /></MaskImage>
                </button>
                <figcaption className="py-3 text-xs uppercase tracking-[0.18em] text-stone">{caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div ref={dialog.ref} role="dialog" aria-modal="true" aria-label="Facility photo viewer"
            className="fixed inset-0 z-50 flex flex-col bg-obsidian/97 p-4 sm:p-8"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
            <button type="button" className={`${control} self-end`} aria-label="Close viewer" onClick={() => setOpen(null)}><X aria-hidden="true" /></button>
            <div className="relative mx-auto my-4 min-h-0 w-full max-w-5xl flex-1" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
              <AnimatePresence initial={false}>
                <motion.div key={open} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                  <Photo id={gallery[open][0]} className="!object-contain" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-center gap-5">
              <button type="button" className={control} aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft aria-hidden="true" /></button>
              <p aria-live="polite" className="min-w-40 text-center text-sm">
                {gallery[open][1]}{!photo(gallery[open][0]).src && ' (photo pending)'}
                <span className="block text-xs text-stone">{open + 1} of {gallery.length}</span>
              </p>
              <button type="button" className={control} aria-label="Next photo" onClick={() => step(1)}><ChevronRight aria-hidden="true" /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
