import { MessageCircle, Phone } from 'lucide-react'
import { company } from '../data/company.js'
import { products, specs } from '../data/products.js'
import { whatsappUrl } from '../lib/enquiry.js'
import Heading from './Heading.jsx'
import MaskImage from './MaskImage.jsx'
import Photo from './Photo.jsx'
import Reveal from './Reveal.jsx'

export default function Collections() {
  return (
    <section id="collections" aria-labelledby="collections-title" className="section bg-obsidian">
      <div className="wrap">
        <Heading id="collections-title" eyebrow="The collections" title="Two granites. A focused supply.">
          Precision-cut Kuppam White and Kuppam Green slabs in bulk quantities, for showrooms, wholesalers and bulk buyers.
        </Heading>
        {products.map((p, i) => (
          <article key={p.id} id={p.id} className="mt-20 grid items-center gap-10 lg:mt-32 lg:grid-cols-12">
            <div className={`relative pb-14 sm:pb-20 lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
              <MaskImage hover className="mr-8 aspect-[4/5] sm:mr-28"><Photo id={p.photo} /></MaskImage>
              <figure className={`absolute bottom-0 right-0 w-3/5 border-4 border-obsidian sm:w-1/2`}>
                <MaskImage className="aspect-[3/2]"><Photo id={p.yardPhoto} /></MaskImage>
                <figcaption className="bg-obsidian pt-2 text-xs text-stone">{p.name} · stock yard</figcaption>
              </figure>
            </div>
            <Reveal className="lg:col-span-5 lg:px-6">
              <p className="eyebrow">0{i + 1} / 0{products.length}</p>
              <h3 className="mt-4 text-5xl lg:text-6xl">{p.name}</h3>
              <p className="lead mt-5">{p.summary}</p>
              <dl className="mt-8 border-t border-champagne/30">
                {specs(p).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 border-b border-champagne/30 py-4 text-sm">
                    <dt className="text-stone">{k}</dt><dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="btn btn-gold" href={whatsappUrl({ product: p.name })} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" className="size-4" />WhatsApp enquiry<span className="sr-only"> about {p.name} (opens in a new tab)</span>
                </a>
                <a className="btn btn-line" href={`tel:${company.phones[0].tel}`}>
                  <Phone aria-hidden="true" className="size-4" />Call us<span className="sr-only"> about {p.name}</span>
                </a>
              </div>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  )
}
