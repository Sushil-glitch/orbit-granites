import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { nav } from '../data/company.js'
import { EASE } from '../lib/motion.js'
import { useDialog } from '../lib/useDialog.js'
import Wordmark from './Wordmark.jsx'

export default function Navbar() {
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const dialog = useDialog(open, () => setOpen(false))

  useEffect(() => {
    const top = new IntersectionObserver(([e]) => setSolid(!e.isIntersecting))
    top.observe(document.getElementById('top-sentinel'))
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.nav ?? e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s))
    const wide = window.matchMedia('(min-width: 1280px)')
    const close = () => wide.matches && setOpen(false)
    wide.addEventListener('change', close)
    return () => { top.disconnect(); spy.disconnect(); wide.removeEventListener('change', close) }
  }, [])

  // Close first (releasing the scroll lock), then navigate and move focus to the target.
  const go = (e, id) => {
    e.preventDefault()
    dialog.skipRestore()
    setOpen(false)
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const target = document.getElementById(id)
      history.pushState(null, '', `#${id}`)
      target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
      target.scrollIntoView()
    }))
  }
  const links = (onClick, cls) => nav.map(([id, text]) => (
    <li key={id}>
      <a href={`#${id}`} onClick={onClick && ((e) => onClick(e, id))} aria-current={active === id ? 'location' : undefined}
        className={`${cls} border-b border-transparent aria-[current]:border-champagne aria-[current]:text-champagne hover:text-champagne`}>{text}</a>
    </li>
  ))

  return (
    <>
      <header data-page className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${solid ? 'border-champagne/25 bg-obsidian/95' : 'border-transparent bg-transparent'}`}>
        <div className="wrap flex h-18 items-center justify-between gap-4">
          <a href="#home" className="inline-flex min-h-11 items-center max-[400px]:[&>span]:text-lg"><Wordmark /></a>
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex gap-4 whitespace-nowrap text-[0.8rem] 2xl:gap-6">{links(null, 'inline-block py-3')}</ul>
          </nav>
          <div className="flex items-center gap-3">
            <a href="./orbit-granites-catalogue.pdf" download="Orbit-Granites-Catalogue.pdf" className="btn btn-gold !hidden !min-h-10 !px-4 !py-2 md:!inline-flex">Request Wholesale Quote</a>
            <button type="button" className="-mr-2 inline-flex size-12 items-center justify-center xl:hidden"
              aria-label="Open menu" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(true)}>
              <Menu aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div ref={dialog.ref} role="dialog" aria-modal="true" aria-label="Menu"
            className="fixed inset-0 z-50 overflow-y-auto bg-obsidian"
            initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35, ease: EASE }}>
            <div className="wrap flex h-18 items-center justify-between">
              <Wordmark />
              <button type="button" className="-mr-2 inline-flex size-12 items-center justify-center" aria-label="Close menu" onClick={() => setOpen(false)}><X aria-hidden="true" /></button>
            </div>
            <nav aria-label="Mobile" className="wrap pb-12">
              <ul className="mt-4">{links(go, 'flex min-h-14 items-center font-display text-3xl')}</ul>
              <a href="./orbit-granites-catalogue.pdf" download="Orbit-Granites-Catalogue.pdf" onClick={() => setOpen(false)} className="btn btn-gold mt-8 w-full">Request Wholesale Quote</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
