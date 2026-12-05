export const EASE = [0.22, 1, 0.36, 1]
export const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}
export const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } }
export const once = { once: true, amount: 0.2 }
