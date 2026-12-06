import { company, nav } from '../data/company.js'
import { signatureProducts as products } from '../data/products.js'
import Reveal from './Reveal.jsx'
import Wordmark from './Wordmark.jsx'

const link = 'inline-flex min-h-11 items-center hover:text-champagne'

export default function Footer() {
  return (
    <footer className="border-t border-champagne/25 bg-obsidian pb-28 pt-20 md:pb-10">
      <Reveal className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div><Wordmark /><p className="lead mt-4 !text-sm">{company.tagline}</p></div>
        <nav aria-label="Footer">
          <h2 className="eyebrow !font-sans">Quick links</h2>
          <ul className="mt-3 grid grid-cols-2 text-sm">{nav.map(([id, text]) => <li key={id}><a className={link} href={`#${id}`}>{text}</a></li>)}</ul>
        </nav>
        <div>
          <h2 className="eyebrow !font-sans">Products</h2>
          <ul className="mt-3 text-sm">{products.map((p) => <li key={p.id}><a className={link} href={`#${p.id}`}>{p.name} · {p.thickness}</a></li>)}</ul>
        </div>
        <address className="text-sm not-italic">
          <h2 className="eyebrow !font-sans">Contact</h2>
          <p className="mt-5 leading-7 text-stone">{company.address}</p>
          {company.phones.map((p) => <a key={p.tel} className={`${link} mr-5`} href={`tel:${p.tel}`}>{p.label}</a>)}
          <a className={`${link} break-all`} href={`mailto:${company.email}`}>{company.email}</a>
        </address>
      </Reveal>
      <div className="wrap mt-14 flex flex-wrap items-center justify-between gap-3 text-xs text-stone">
        <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
        <p>Maintained by Sushil Kumar</p>
      </div>
    </footer>
  )
}
