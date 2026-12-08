import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react'
import { signatureProducts as products, specs } from '../data/products.js'
import { EASE } from '../lib/motion.js'
import Heading from './Heading.jsx'
import Photo from './Photo.jsx'

const face = 'absolute inset-0 overflow-hidden rounded-xl border border-champagne/50 [backface-visibility:hidden]'

export default function StoneViewer({ onEnquire }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const reduce = useReducedMotion()
  const front = useRef(null)
  const back = useRef(null)
  const focusFace = useRef(false)
  const start = useRef(null)
  const swiped = useRef(false)
  const card = useRef(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const tiltX = useSpring(rx, { stiffness: 150, damping: 24 })
  const tiltY = useSpring(ry, { stiffness: 150, damping: 24 })
  const product = products[index]

  useEffect(() => {
    if (!focusFace.current) return
    focusFace.current = false
    ;(flipped ? back : front).current?.focus({ preventScroll: true })
  }, [flipped])

  const select = (i) => {
    // If focus is on the back face, which is about to be hidden, move it to the front.
    if (flipped && card.current.contains(document.activeElement)) focusFace.current = true
    setIndex((i + products.length) % products.length)
    setFlipped(false)
  }
  const flip = (value) => { focusFace.current = true; setFlipped(value) }
  const level = () => { rx.set(0); ry.set(0) }

  const onPointerMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - box.left) / box.width - 0.5) * 14) // max ±7°
    rx.set((0.5 - (e.clientY - box.top) / box.height) * 14)
  }
  const onPointerDown = (e) => { swiped.current = false; start.current = [e.clientX, e.clientY] }
  const onPointerUp = (e) => {
    if (!start.current) return
    const dx = e.clientX - start.current[0]
    const dy = e.clientY - start.current[1]
    start.current = null
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { swiped.current = true; select(index + (dx < 0 ? 1 : -1)) }
  }
  // A swipe must not also count as a click on whatever sits under the finger.
  const onClickCapture = (e) => { if (swiped.current && e.detail !== 0) { e.preventDefault(); e.stopPropagation(); swiped.current = false } }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') select(index - 1)
    if (e.key === 'ArrowRight') select(index + 1)
    if (e.key === 'Escape' && flipped) flip(false)
  }

  const hiddenFace = (isHidden) => ({
    inert: isHidden,
    'aria-hidden': isHidden,
    initial: false,
    animate: reduce ? { opacity: isHidden ? 0 : 1 } : undefined,
    transition: { duration: 0.2 },
  })

  return (
    <section id="experience" aria-labelledby="experience-title" className="section bg-charcoal">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2" onKeyDown={onKeyDown}>
        <div>
          <Heading id="experience-title" eyebrow="The signature experience" title="Specialists in Kuppam White & Kuppam Green.">
            Our core specialization: precision-cut 18 mm Kuppam White and Kuppam Green granite slabs. Turn a slab over for its specification, then send us your enquiry.
          </Heading>
          <div role="group" aria-label="Choose a granite" className="mt-10 flex flex-wrap gap-x-8">
            {products.map((p, i) => (
              <button key={p.id} type="button" aria-pressed={i === index} onClick={() => select(i)}
                className="relative min-h-12 font-display text-3xl text-stone aria-pressed:text-soft">
                {p.name}
                {i === index && <motion.span layoutId="stone-tab" className="absolute inset-x-0 bottom-0 h-px bg-champagne" transition={{ duration: 0.55, ease: EASE }} />}
              </button>
            ))}
          </div>
          <div className="mt-8 flex items-center gap-4">
            <button type="button" className="btn btn-line !size-12 !p-0" aria-label="Previous granite" onClick={() => select(index - 1)}><ChevronLeft aria-hidden="true" /></button>
            <p aria-live="polite" className="min-w-20 text-center text-sm tracking-[0.2em]">0{index + 1} / 0{products.length}<span className="sr-only">: {product.name}</span></p>
            <button type="button" className="btn btn-line !size-12 !p-0" aria-label="Next granite" onClick={() => select(index + 1)}><ChevronRight aria-hidden="true" /></button>
          </div>
          <p className="mt-4 text-xs text-stone">Swipe the slab, or use the arrow keys while a control here has focus.</p>
        </div>

        <div className="mx-auto w-full max-w-md pr-3 [perspective:1000px]">
          <div ref={card}>
              <motion.div className="h-[34rem] w-full touch-pan-y sm:h-[36rem] select-none [transform-style:preserve-3d]"
                style={{ rotateX: reduce ? 0 : tiltX, rotateY: reduce ? 0 : tiltY }}
                onPointerMove={onPointerMove} onPointerLeave={level} onPointerDown={onPointerDown} onPointerUp={onPointerUp}
                onPointerCancel={() => { start.current = null }} onClickCapture={onClickCapture}>
                <motion.div className="relative h-full w-full [transform-style:preserve-3d]" initial={false}
                  animate={{ rotateY: !reduce && flipped ? 180 : 0 }} transition={{ duration: reduce ? 0 : 0.75, ease: EASE }}>
                  {!reduce && <div aria-hidden="true" className="absolute inset-0 rounded-xl bg-[#5b4a2b] shadow-[0_40px_60px_-20px_rgb(0_0_0/0.8)] [transform:translateZ(-7px)]" />}
                  {!reduce && <div aria-hidden="true" className="absolute inset-0 rounded-xl bg-[#2c271f] [transform:translateZ(-3px)]" />}
                  <motion.div className={`${face} [transform:translateZ(1px)]`} {...hiddenFace(flipped)}>
                    <button ref={front} type="button" onClick={() => flip(true)} className="relative block h-full w-full text-left focus-visible:-outline-offset-4">
                      <AnimatePresence initial={false}>
                        <motion.span key={product.id} className="absolute inset-0 block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
                          {product.publicImage ? (
                            <img
                              src={product.publicImage}
                              alt={`${product.name} granite slab`}
                              loading="lazy"
                              decoding="async"
                              draggable="false"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <Photo id={product.photo} />
                          )}
                        </motion.span>
                      </AnimatePresence>
                      <span className="absolute inset-x-0 bottom-0 block bg-linear-to-t from-obsidian via-obsidian/85 to-transparent p-6 pt-20">
                        <span className="eyebrow">0{index + 1}</span>
                        <span className="mt-2 block font-display text-4xl">{product.name}</span>
                        <span className="mt-3 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-stone"><RotateCw aria-hidden="true" className="size-4 text-champagne" />Flip for specification</span>
                      </span>
                    </button>
                  </motion.div>
                  <motion.div className={`${face} flex flex-col bg-ivory p-6 text-obsidian light sm:p-8 ${reduce ? '' : '[transform:rotateY(180deg)_translateZ(8px)]'}`} {...hiddenFace(!flipped)}>
                    <p className="eyebrow">Specification</p>
                    <h3 className="mt-2 text-4xl">{product.name}</h3>
                    <dl className="mt-4 border-t border-obsidian/15">
                      {specs(product).map(([k, v]) => (
                        <div key={k} className="border-b border-obsidian/15 py-2">
                          <dt className="text-[0.65rem] uppercase tracking-[0.16em] text-obsidian/70">{k}</dt>
                          <dd className="text-sm font-bold">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-auto grid gap-2 pt-4">
                      <a ref={back} href="#contact" className="btn btn-gold" onClick={() => onEnquire(product.name)}>Enquire about this granite</a>
                      <button type="button" className="btn btn-line" onClick={() => flip(false)}>Return to front</button>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
