import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, ImageOff, MessageCircle, Pause, Play } from 'lucide-react'
import { products } from '../data/products.js'
import { whatsappUrl } from '../lib/enquiry.js'
import Heading from './Heading.jsx'
import Photo from './Photo.jsx'

const SPRING = { type: 'spring', stiffness: 260, damping: 30, mass: 0.9 }

function getPerView() {
  if (typeof window === 'undefined') return 3
  if (window.innerWidth >= 1024) return 3
  if (window.innerWidth >= 768) return 2
  return 1
}

function GraniteCard({ product, onEnquire, reduce }) {
  const [mediaIndex, setMediaIndex] = useState(0)
  const gallery = product.gallery?.length ? product.gallery : []
  const activePhotoId = gallery[mediaIndex]?.id ?? product.photo

  return (
    <article
      id={product.id}
      className="group flex h-full flex-col border border-champagne/25 bg-charcoal/70 transition-colors duration-300 hover:border-champagne/60"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-obsidian">
        {activePhotoId ? (
          <div className={`h-full w-full ${reduce ? '' : 'transition-transform duration-700 ease-out group-hover:scale-[1.04]'}`}>
            <Photo id={activePhotoId} />
          </div>
        ) : product.publicImage ? (
          <div className={`h-full w-full ${reduce ? '' : 'transition-transform duration-700 ease-out group-hover:scale-[1.04]'}`}>
            <img
              src={product.publicImage}
              alt={`${product.name} granite slab`}
              loading="lazy"
              decoding="async"
              draggable="false"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div
            role="img"
            aria-label={`${product.name} — ${product.character}. Sample photograph available on enquiry.`}
            className="pending flex h-full w-full flex-col justify-between p-6 pt-16"
          >
            <div className="my-auto border border-champagne/30 bg-obsidian/90 p-5 text-left">
              <span className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.22em] text-champagne">
                <ImageOff aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                Sample photo on enquiry
              </span>
              <p className="mt-2 font-display text-3xl text-soft">{product.name}</p>
              <p className="mt-2 text-xs leading-6 text-stone">{product.character}</p>
              <div className="mt-4 border-t border-champagne/20 pt-3 text-[0.7rem] text-soft/80">
                Request current lot photos, slab dimensions &amp; finishes via WhatsApp or the enquiry form below.
              </div>
            </div>
          </div>
        )}
        <span className="absolute left-4 top-4 border border-champagne/45 bg-obsidian/90 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-champagne">
          {product.availability}
        </span>
      </div>

      {gallery.length > 1 && (
        <div
          className="flex items-center gap-2 border-b border-champagne/20 bg-obsidian/60 px-4 py-2.5"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <span className="mr-auto text-[0.65rem] uppercase tracking-[0.18em] text-stone">View</span>
          {gallery.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMediaIndex(idx)}
              aria-pressed={mediaIndex === idx}
              className={`min-h-8 border px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] transition-colors ${
                mediaIndex === idx
                  ? 'border-champagne bg-champagne text-obsidian'
                  : 'border-champagne/30 text-stone hover:border-champagne hover:text-soft'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-3xl text-soft">{product.name}</h3>
          <span className="text-xs uppercase tracking-[0.18em] text-champagne">
            {product.signature ? product.thickness : 'On enquiry'}
          </span>
        </div>
        <p className="mt-3 text-sm leading-7 text-stone">{product.summary}</p>
        <dl className="mt-5 border-t border-champagne/20 pt-3 text-xs">
          <div className="flex justify-between gap-4 py-1.5">
            <dt className="text-stone">Character</dt>
            <dd className="text-right text-soft/90">{product.character}</dd>
          </div>
          <div className="flex justify-between gap-4 py-1.5">
            <dt className="text-stone">Supply</dt>
            <dd className="text-right text-soft/90">{product.supply}</dd>
          </div>
        </dl>

        <div
          className="mt-auto flex flex-wrap gap-2.5 pt-6"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <a
            href="#contact"
            onClick={() => onEnquire?.(product.name)}
            className="btn btn-gold flex-1"
          >
            Enquire Now
          </a>
          <a
            href={whatsappUrl({ product: product.name })}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp enquiry about ${product.name} (opens in a new tab)`}
            className="btn btn-line !px-4"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Collections({ onEnquire }) {
  const reduce = useReducedMotion()
  const [perView, setPerView] = useState(getPerView)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [autoplay, setAutoplay] = useState(() => !reduce)

  const maxIndex = Math.max(0, products.length - perView)

  useEffect(() => {
    const onResize = () => {
      const next = getPerView()
      setPerView(next)
      setIndex((i) => Math.min(i, Math.max(0, products.length - next)))
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (reduce) setAutoplay(false)
  }, [reduce])

  useEffect(() => {
    if (reduce || !autoplay || paused || maxIndex === 0) return
    const timer = window.setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1))
    }, 5500)
    return () => window.clearInterval(timer)
  }, [reduce, autoplay, paused, maxIndex])

  const step = (delta) => {
    setIndex((i) => {
      const next = i + delta
      if (next < 0) return maxIndex
      if (next > maxIndex) return 0
      return next
    })
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      step(-1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      step(1)
    }
  }

  return (
    <section id="collections" aria-labelledby="collections-title" className="section bg-obsidian">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Heading id="collections-title" eyebrow="The collections" title="Signature supply & enquiry range.">
            Precision-cut 20 mm Kuppam White and Kuppam Green slabs for showrooms and bulk buyers, alongside additional granite varieties available on enquiry.
          </Heading>
          <div className="flex items-center gap-3 self-start lg:self-auto">
            {!reduce && (
              <button
                type="button"
                onClick={() => setAutoplay((v) => !v)}
                aria-pressed={autoplay}
                aria-label={autoplay ? 'Pause carousel autoplay' : 'Start carousel autoplay'}
                className="btn btn-line !size-12 !p-0"
              >
                {autoplay ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous granite variety"
              className="btn btn-line !size-12 !p-0"
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <p aria-live="polite" className="min-w-16 text-center text-xs font-bold tracking-[0.2em] text-stone">
              0{index + 1} / 0{maxIndex + 1}
            </p>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next granite variety"
              className="btn btn-line !size-12 !p-0"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Granite varieties"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false)
          }}
          className="-mx-2.5 mt-12 overflow-hidden focus-visible:outline-offset-4"
        >
          <motion.ul
            className="flex touch-pan-y cursor-grab active:cursor-grabbing"
            style={{ width: `${(products.length / perView) * 100}%` }}
            animate={{ x: `-${(index * 100) / products.length}%` }}
            transition={reduce ? { duration: 0 } : SPRING}
            drag={reduce ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragStart={() => setPaused(true)}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50 || info.velocity.x < -300) step(1)
              else if (info.offset.x > 50 || info.velocity.x > 300) step(-1)
            }}
          >
            {products.map((product) => (
              <li
                key={product.id}
                style={{ width: `${100 / products.length}%` }}
                className="shrink-0 px-2.5"
              >
                <GraniteCard product={product} onEnquire={onEnquire} reduce={reduce} />
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-champagne/20 pt-5">
          <div className="flex items-center gap-2" role="group" aria-label="Carousel slide progress">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show slide ${i + 1}`}
                aria-current={index === i ? 'true' : undefined}
                className={`h-1.5 transition-all duration-300 ${
                  index === i ? 'w-10 bg-champagne' : 'w-4 bg-champagne/30 hover:bg-champagne/60'
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-stone">
            Drag, swipe, or use Left/Right arrow keys to browse all {products.length} varieties.
          </p>
        </div>
      </div>
    </section>
  )
}
