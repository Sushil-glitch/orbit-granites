import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../lib/enquiry.js'

/* Shown on phones after the hero, and hidden near the contact form and footer so it covers nothing. */
export default function MobileCta() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const blocked = new Set()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? blocked.add(e.target) : blocked.delete(e.target)))
      setShow(blocked.size === 0)
    })
    ;['#home', '#experience', '#contact', 'footer'].forEach((s) => observer.observe(document.querySelector(s)))
    return () => observer.disconnect()
  }, [])
  if (!show) return null
  return (
    <div data-page className="fixed inset-x-0 bottom-0 z-30 border-t border-champagne/40 bg-obsidian p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <a className="btn btn-gold w-full" href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" className="size-4" />Enquire on WhatsApp</a>
    </div>
  )
}
