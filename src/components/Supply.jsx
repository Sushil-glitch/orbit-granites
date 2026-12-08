import { motion, useReducedMotion } from 'motion/react'
import { origin, destinations } from '../data/content.js'
import { EASE } from '../lib/motion.js'
import Heading from './Heading.jsx'

export default function Supply() {
  const reduce = useReducedMotion()
  return (
    <section id="supply" aria-labelledby="supply-title" className="light section">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2">
        <div>
          <Heading id="supply-title" eyebrow="Supply network" title="From Krishnagiri to four states, and across the sea.">
            Regular, timely slab deliveries across four South Indian states. Proven export capability with shipments delivered to Sri Lanka; open to international buyers and export enquiries.
          </Heading>
          <ul className="mt-10 border-t border-obsidian/15">
            {destinations.map((d) => (
              <li key={d.name} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-obsidian/15 py-4">
                <span className="font-display text-2xl">{d.name}</span>
                <span className="text-sm text-obsidian/75">{d.note}</span>
              </li>
            ))}
          </ul>
        </div>
        <figure className="rounded-xl bg-obsidian p-4 text-soft sm:p-8">
          <motion.svg viewBox="0 0 500 480" className="w-full" role="img" aria-labelledby="map-desc"
            initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
            <desc id="map-desc">Schematic linking Krishnagiri District to Tamil Nadu, Andhra Pradesh, Karnataka, Kerala and Sri Lanka.</desc>
            {destinations.map((d, i) => {
              const delay = i * 0.1
              return (
                <g key={d.name}>
                  <motion.path d={`M${origin.x} ${origin.y} Q ${(origin.x + d.x) / 2 + 30} ${(origin.y + d.y) / 2 - 20} ${d.x} ${d.y}`}
                    fill="none" stroke="#c9a45c" strokeWidth="1.5"
                    variants={reduce ? {} : { hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1 } }}
                    transition={{ duration: 0.85, delay, ease: EASE }} />
                  <motion.g variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} transition={{ duration: 0.55, delay: delay + 0.45 }}>
                    <circle cx={d.x} cy={d.y} r="7" fill="#101010" stroke="#c9a45c" strokeWidth="2" />
                    <text x={d.x} y={d.y + (d.y < origin.y ? -18 : 28)} textAnchor="middle" fill="#f7f5f0" fontSize="17">{d.name}</text>
                  </motion.g>
                </g>
              )
            })}
            <rect x={origin.x - 8} y={origin.y - 8} width="16" height="16" fill="#c9a45c" transform={`rotate(45 ${origin.x} ${origin.y})`} />
            <text x={origin.x + 18} y={origin.y + 6} fill="#c9a45c" fontSize="17" fontWeight="700">Krishnagiri</text>
          </motion.svg>
          <figcaption className="border-t border-champagne/30 pt-4 text-xs leading-6 text-stone">
            Schematic only. Not a map to scale; lines are illustrative, not shipping routes.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
