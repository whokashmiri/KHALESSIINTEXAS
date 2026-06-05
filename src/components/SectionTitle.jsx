import { motion } from 'framer-motion'

export default function SectionTitle({ eyebrow, title, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: .8 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[.35em] text-gold">{eyebrow}</p>
      <h2 className="font-display text-4xl font-semibold leading-tight text-cocoa md:text-6xl">{title}</h2>
      {text && <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-softbrown md:text-lg">{text}</p>}
    </motion.div>
  )
}
