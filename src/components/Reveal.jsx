import { motion } from 'motion/react'
import { reveal, once } from '../lib/motion.js'

export default function Reveal({ as = 'div', children, ...props }) {
  const Tag = motion[as]
  return <Tag variants={reveal} initial="hidden" whileInView="show" viewport={once} {...props}>{children}</Tag>
}
