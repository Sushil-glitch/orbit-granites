import { motion, useReducedMotion } from 'motion/react'
import { User } from 'lucide-react'
import { company, leadership } from '../data/company.js'
import { highlights } from '../data/content.js'
import { leadershipPhoto } from '../data/media.js'
import { EASE, reveal, stagger, once } from '../lib/motion.js'
import Heading from './Heading.jsx'
import Photo from './Photo.jsx'
import Reveal from './Reveal.jsx'
import MaskImage from './MaskImage.jsx'

export default function About() {
  const reduce = useReducedMotion()
  return (
    <section id="about" aria-labelledby="about-title" className="light section">
      <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <MaskImage className="aspect-[4/5]"><Photo id="about" /></MaskImage>
          <motion.p className="relative -mt-10 ml-auto flex w-fit items-end gap-4 bg-obsidian px-6 py-4 text-soft sm:-mt-14"
            initial={{ opacity: 0, x: reduce ? 0 : 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={once}
            transition={{ duration: 0.8, ease: EASE }}>
            <span className="font-display text-7xl leading-[0.8] text-champagne sm:text-8xl">15</span>
            <span className="eyebrow !text-soft">Years of<br />experience</span>
          </motion.p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-obsidian/15 pt-5 text-xs">
            <div>
              <dt className="font-bold uppercase tracking-[0.16em] text-bronze">Specialization</dt>
              <dd className="mt-1 text-sm text-obsidian/85">Kuppam White &amp; Kuppam Green</dd>
            </div>
            <div>
              <dt className="font-bold uppercase tracking-[0.16em] text-bronze">Standard Cut</dt>
              <dd className="mt-1 text-sm text-obsidian/85">18 mm Wholesale Slabs</dd>
            </div>
            <div className="col-span-2 border-t border-obsidian/10 pt-3">
              <dt className="font-bold uppercase tracking-[0.16em] text-bronze">GSTIN</dt>
              <dd className="mt-1 text-sm font-semibold tracking-[0.06em] text-obsidian/90">{company.gstin}</dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-7">
          <Heading id="about-title" eyebrow="About Orbit Granites" title="Cut with precision in Krishnagiri." />
          <Reveal as="p" className="lead mt-6">{company.about}</Reveal>
          <motion.ul className="mt-8 border-t border-obsidian/15" variants={stagger} initial="hidden" whileInView="show" viewport={once}>
            {highlights.map(([Icon, title, text]) => (
              <motion.li key={title} variants={reveal} className="flex gap-4 border-b border-obsidian/15 py-4">
                <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-bronze" strokeWidth={1.3} />
                <div>
                  <h3 className="text-2xl">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-obsidian/75">{text}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      <div className="wrap mt-16 border-t border-obsidian/15 pt-12 lg:mt-20 lg:pt-16">
        <Heading id="leadership-title" eyebrow="Meet Our Leadership" title="Guided by industry experience.">
          Dedicated leadership overseeing granite processing, quality inspection, and wholesale supply from Krishnagiri.
        </Heading>
        <motion.ul
          className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.1 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {leadership.map((person) => {
            const portrait = leadershipPhoto(person.id)
            return (
              <motion.li
                key={person.id}
                variants={{
                  hidden: { opacity: 0, y: reduce ? 0 : 18 },
                  show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.5, ease: EASE } },
                }}
                className="group border border-obsidian/15 bg-soft p-5 transition-colors duration-300 hover:border-bronze/60 sm:last:col-span-2 sm:last:mx-auto sm:last:w-full sm:last:max-w-[calc(50%-1rem)] lg:last:col-span-1 lg:last:max-w-none"
              >
                <div className="aspect-[4/5] overflow-hidden bg-obsidian/5">
                  {portrait ? (
                    <img
                      src={portrait}
                      alt={person.title ? `${person.name}, ${person.title}` : person.name}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover ${person.objectPosition ?? 'object-center'} ${
                        reduce ? '' : 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                      }`}
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={`Portrait pending for ${person.name}`}
                      className="flex h-full w-full flex-col items-center justify-center border border-dashed border-obsidian/20 bg-ivory/70 p-4 text-center"
                    >
                      <span className="flex size-12 items-center justify-center rounded-full border border-bronze/35 bg-soft text-bronze">
                        <User aria-hidden="true" className="size-5" strokeWidth={1.4} />
                      </span>
                      <span className="mt-3 text-[0.62rem] font-bold uppercase tracking-[0.22em] text-bronze">
                        Portrait pending
                      </span>
                    </div>
                  )}
                </div>
                <div className="pt-5">
                  <h3 className="text-3xl text-obsidian">{person.name}</h3>
                  {person.title && (
                    <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.2em] text-bronze">{person.title}</p>
                  )}
                  {person.bio && <p className="mt-2 text-sm leading-7 text-obsidian/75">{person.bio}</p>}
                </div>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
