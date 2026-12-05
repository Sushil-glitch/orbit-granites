import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowDown, MapPin } from 'lucide-react'
import { company } from '../data/company.js'
import { EASE, reveal } from '../lib/motion.js'
import { photo } from '../data/media.js'
import Photo from './Photo.jsx'

const lines = ['Trusted Wholesale', 'Granite Manufacturers', '& Suppliers']
const line = { hidden: { y: '105%', opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.85, ease: EASE } } }

export default function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const y = useTransform(smooth, [0, 1], ['0%', '8%'])

  return (
    <section ref={ref} id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden">
      <motion.div className="absolute inset-0 -z-20" style={{ y: reduce ? 0 : y }}>
        <motion.div className="h-full w-full" initial={{ scale: reduce ? 1 : 1.06 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: EASE }}>
          <Photo id="hero" eager label={false} />
        </motion.div>
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-obsidian via-obsidian/70 to-obsidian/45" />

      <motion.div className="wrap pb-8 pt-32" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
        <motion.p variants={reveal} className="eyebrow flex items-center gap-2"><MapPin aria-hidden="true" className="size-4" />Krishnagiri District, Tamil Nadu</motion.p>
        <h1 id="hero-title" className="mt-6">
          <span className="sr-only">ORBIT GRANITES — {company.tagline}</span>
          <span aria-hidden="true">
            <span className="block overflow-hidden"><motion.span variants={line} className="block font-sans text-sm font-bold uppercase tracking-[0.42em] sm:text-lg">Orbit Granites</motion.span></span>
            <span className="mt-4 block text-[clamp(2.4rem,7.2vw,7rem)] leading-[1.02]">
              {lines.map((text) => <span key={text} className="block overflow-hidden pb-[0.06em]"><motion.span variants={line} className="block">{text}</motion.span></span>)}
            </span>
          </span>
        </h1>
        <motion.p variants={reveal} className="mt-6 max-w-2xl text-base leading-8 text-soft/85">{company.subheadline}</motion.p>
        <motion.div variants={reveal} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#collections" className="btn btn-gold">Explore Collections</a>
          <a href="#contact" className="btn btn-line">Request Wholesale Quote</a>
        </motion.div>
        <motion.div variants={reveal} className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-champagne/30 pt-3">
          <a href="#about" className="inline-flex min-h-11 items-center gap-2 text-xs uppercase tracking-[0.2em]">Scroll to discover<ArrowDown aria-hidden="true" className="size-4 text-champagne" /></a>
          <p className="text-xs text-stone">Kuppam White · Kuppam Green · 20 mm</p>
        </motion.div>
        {/* Removed automatically once src/assets/photos/hero.webp exists. */}
        <HeroPending />
      </motion.div>
    </section>
  )
}

function HeroPending() {
  return photo('hero').src ? null : <p className="absolute right-4 top-22 text-[0.65rem] uppercase tracking-[0.2em] text-stone">Hero photo pending</p>
}
