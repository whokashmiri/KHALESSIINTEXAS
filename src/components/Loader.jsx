import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Loader() {
  const [show, setShow] = useState(true)
  useEffect(() => { const t = setTimeout(() => setShow(false), 1200); return () => clearTimeout(t) }, [])
  return (
    <AnimatePresence>
      {show && <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-[90] grid place-items-center bg-ivory">
        <motion.div initial={{ scale: .9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: 'linear' }} className="mx-auto mb-6 h-16 w-16 rounded-full border border-gold/30 border-t-gold" />
          <p className="font-display text-3xl tracking-[.25em] text-cocoa">KHALESSIINTEXAS</p>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  )
}
