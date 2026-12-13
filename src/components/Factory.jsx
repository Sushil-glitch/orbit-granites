import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { chapters } from '../data/content.js'
import Heading from './Heading.jsx'
import Photo from './Photo.jsx'
import Reveal from './Reveal.jsx'

export default function Factory() {
  const [active, setActive] = useState(0)
  const list = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: list, offset: ['start center', 'end center'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  // Derived from progress, so jumping past the section never leaves a stale chapter. Re-renders only on change.
  useMotionValueEvent(scrollYProgress, 'change', (p) =>
    setActive(Math.min(chapters.length - 1, Math.max(0, Math.floor(p * chapters.length)))))

  return (
    <section id="factory" aria-labelledby="factory-title" className="section bg-obsidian">
      <div className="wrap">
        <Heading id="factory-title" eyebrow="Behind the Stones" title="From Raw Stone to Refined Surface." />
        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="hidden lg:block">
            <div className="sticky top-28 h-[calc(100svh-9rem)] max-h-[46rem] overflow-hidden rounded-xl">
              <AnimatePresence initial={false}>
                <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                  <Photo id={chapters[active][0]} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="relative lg:pl-10">
            <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-px bg-soft/15 lg:block">
              <motion.div className="h-full w-px origin-top bg-champagne" style={{ scaleY: reduce ? 1 : scaleY }} />
            </div>
            <ol ref={list}>
              {chapters.map(([id, title, text], i) => (
                <li key={id} className="flex flex-col justify-center py-8 lg:min-h-[48svh] lg:py-10">
                  <Reveal>
                    <div className="mb-6 aspect-[4/3] overflow-hidden rounded-xl lg:hidden"><Photo id={id} /></div>
                    <p className="eyebrow">Chapter 0{i + 1}</p>
                    <h3 className="mt-4 text-4xl lg:text-5xl">{title}</h3>
                    <p className="lead mt-4">{text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
