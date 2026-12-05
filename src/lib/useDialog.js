import { useEffect, useRef } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/* Modal behaviour: scroll lock, inert background, Escape, focus trap and focus restoration. */
export function useDialog(open, onClose, extraKeys) {
  const ref = useRef(null)
  const restore = useRef(true)
  const handlers = useRef({})
  useEffect(() => { handlers.current = { onClose, extraKeys } })

  useEffect(() => {
    if (!open) return
    const node = ref.current
    const opener = document.activeElement
    const root = document.documentElement
    const overflow = root.style.overflow
    const outside = [...document.querySelectorAll('[data-page]')]
    restore.current = true
    root.style.overflow = 'hidden'
    outside.forEach((el) => { el.inert = true })
    node.querySelector(FOCUSABLE)?.focus({ preventScroll: true })

    const onKey = (e) => {
      if (e.key === 'Escape') return handlers.current.onClose()
      handlers.current.extraKeys?.(e)
      if (e.key !== 'Tab') return
      const items = [...node.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null)
      const first = items[0]
      const last = items.at(-1)
      const out = !node.contains(document.activeElement)
      if (e.shiftKey && (out || document.activeElement === first)) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && (out || document.activeElement === last)) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      root.style.overflow = overflow
      outside.forEach((el) => { el.inert = false })
      if (restore.current) opener?.focus?.({ preventScroll: true })
    }
  }, [open])

  return { ref, skipRestore: () => { restore.current = false } }
}
