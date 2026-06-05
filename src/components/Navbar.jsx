import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = ['About','Services','Products','Social','Gallery','Booking','FAQ','Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="fixed inset-x-0 top-0 z-50 px-4 py-4">
      <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3">
        <a href="#home" className="font-display text-xl font-bold tracking-[.18em] text-cocoa">KHALESSI</a>
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium text-cocoa/75 transition hover:text-gold">{link}</a>)}
        </div>
        <a href="#booking" className="hidden rounded-full gold-gradient px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-gold/20 md:inline-flex">Book Now</a>
        <button aria-label="Open menu" onClick={() => setOpen(!open)} className="lg:hidden">{open ? <X/> : <Menu/>}</button>
      </nav>
      {open && <div className="glass mx-4 mt-3 rounded-3xl p-5 lg:hidden">{links.map((link) => <a onClick={() => setOpen(false)} key={link} href={`#${link.toLowerCase()}`} className="block rounded-2xl px-4 py-3 text-cocoa hover:bg-white/60">{link}</a>)}</div>}
    </motion.header>
  )
}
