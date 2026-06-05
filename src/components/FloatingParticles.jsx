import { motion } from 'framer-motion'

export default function FloatingParticles() {
  return <div className="pointer-events-none absolute inset-0 overflow-hidden">{Array.from({ length: 18 }).map((_, i) => <motion.span key={i} animate={{ y: [-10, -70, -10], opacity: [.18, .55, .18] }} transition={{ duration: 4 + i % 5, repeat: Infinity, delay: i * .2 }} className="absolute h-1.5 w-1.5 rounded-full bg-gold/60" style={{ left: `${(i * 17) % 100}%`, top: `${(i * 23) % 100}%` }} />)}</div>
}
