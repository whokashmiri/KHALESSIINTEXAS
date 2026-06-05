import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

export default function CustomCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 35 })
  const sy = useSpring(y, { stiffness: 500, damping: 35 })
  useEffect(() => {
    const move = (e) => { x.set(e.clientX - 16); y.set(e.clientY - 16) }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])
  return <motion.div style={{ x: sx, y: sy }} className="pointer-events-none fixed z-[100] hidden h-8 w-8 rounded-full border border-gold/80 mix-blend-multiply md:block" />
}
