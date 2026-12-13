import { useState } from 'react'
import { MessageCircle, Phone, Mail, MapPin, Navigation } from 'lucide-react'
import { company } from '../data/company.js'
import { products } from '../data/products.js'
import { validate, whatsappUrl } from '../lib/enquiry.js'
import Heading from './Heading.jsx'
import Reveal from './Reveal.jsx'

const fields = [
  ['name', 'Name', { autoComplete: 'name', required: true }],
  ['mobile', 'Mobile number', { type: 'tel', autoComplete: 'tel', required: true }],
  ['email', 'Email (optional)', { type: 'email', autoComplete: 'email' }],
  ['location', 'Location', { autoComplete: 'address-level2', required: true }],
]
const empty = { name: '', mobile: '', email: '', location: '', product: '', quantity: '', message: '' }

export default function Contact({ product, onProduct }) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [url, setUrl] = useState('')
  const data = { ...values, product }

  const set = (key, value) => {
    if (key === 'product') onProduct(value)
    else setValues((v) => ({ ...v, [key]: value }))
    setErrors((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => k !== key)))
    setUrl('')
  }
  const submit = (e) => {
    e.preventDefault()
    const found = validate(data)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return e.currentTarget.elements[first].focus()
    const next = whatsappUrl(data)
    setUrl(next)
    window.open(next, '_blank', 'noopener,noreferrer')
  }
  const bind = (key) => ({
    id: `f-${key}`, name: key, value: data[key], className: 'field',
    onChange: (e) => set(key, e.target.value),
    'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `e-${key}` : undefined,
  })
  const error = (key) => errors[key] && <p id={`e-${key}`} className="mt-1 text-sm text-red-800">{errors[key]}</p>
  const label = (key, text) => <label htmlFor={`f-${key}`} className="text-sm font-bold">{text}</label>

  return (
    <section id="contact" aria-labelledby="contact-title" className="light section">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Heading id="contact-title" eyebrow="Contact Us" title="Let’s Bring Your Vision to Life.">
            Tell us which granite you need and where it is going. Dimensions, finishes, quantities and delivery terms are confirmed directly with you.
          </Heading>
          <address className="mt-10 space-y-1 border-t border-obsidian/15 pt-6 text-sm not-italic">
            <a className="flex min-h-11 items-center gap-3 hover:underline" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" className="size-4 shrink-0 text-bronze" />WhatsApp +91 97902 55537
            </a>
            {company.phones.map((p) => (
              <a key={p.tel} className="flex min-h-11 items-center gap-3 hover:underline" href={`tel:${p.tel}`}>
                <Phone aria-hidden="true" className="size-4 shrink-0 text-bronze" />{p.label}
              </a>
            ))}
            <a className="flex min-h-11 items-center gap-3 break-all hover:underline" href={`mailto:${company.email}`}>
              <Mail aria-hidden="true" className="size-4 shrink-0 text-bronze" />{company.email}
            </a>
            <p className="flex gap-3 py-3 leading-7"><MapPin aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-bronze" />{company.address}</p>
            <a
              className="btn btn-gold mt-3 inline-flex items-center gap-2.5"
              href={company.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation aria-hidden="true" className="size-4" />
              Get Directions on Google Maps
            </a>
          </address>
        </div>
        <Reveal className="lg:col-span-6 lg:col-start-7">
          <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
            {fields.map(([key, text, props]) => (
              <div key={key}>{label(key, text)}<input {...props} {...bind(key)} />{error(key)}</div>
            ))}
            <div>
              {label('product', 'Granite interest')}
              <select required {...bind('product')}>
                <option value="">Choose a granite</option>
                {[...products.map((p) => p.name), 'Both granites'].map((n) => <option key={n}>{n}</option>)}
              </select>
              {error('product')}
            </div>
            <div>{label('quantity', 'Quantity / requirements (optional)')}<input {...bind('quantity')} /></div>
            <div className="sm:col-span-2">{label('message', 'Message')}<textarea rows="4" required {...bind('message')} />{error('message')}</div>
            <div className="sm:col-span-2">
              <button type="submit" className="btn btn-gold w-full sm:w-auto"><MessageCircle aria-hidden="true" className="size-4" />Continue to WhatsApp</button>
              <p className="mt-4 text-sm leading-6 text-obsidian/75">This opens WhatsApp with your details filled in. <strong>You must press send there.</strong> This website does not send or store your enquiry.</p>
              <div role="status">
                {url && (
                  <p className="mt-4 border-l-2 border-bronze pl-4 text-sm leading-6">
                    Your message is ready but not yet sent. If WhatsApp did not open, <a className="font-bold underline" href={url} target="_blank" rel="noopener noreferrer">open it here</a>.
                  </p>
                )}
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
