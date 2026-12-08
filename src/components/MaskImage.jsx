import { motion, useReducedMotion } from 'motion/react'
import { EASE, once } from '../lib/motion.js'

/* The unclipped wrapper is observed; only the child is masked. */
export default function MaskImage({ children, className = '', hover = false }) {
  const reduce = useReducedMotion()
  return (
    <motion.div className={`group overflow-hidden rounded-xl ${className}`} initial="hidden" whileInView="show" viewport={once}>
      <motion.div className="h-full w-full"
        variants={reduce
          ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
          : { hidden: { clipPath: 'inset(0% 0% 100% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
        transition={{ duration: 0.85, ease: EASE }}>
        <div className={`h-full w-full ${hover ? 'transition-transform duration-700 motion-safe:group-hover:scale-[1.04]' : ''}`}>{children}</div>
      </motion.div>
    </motion.div>
  )
}
