import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { ChevronLeft, ChevronRight, MapPin, Mail, Phone, Star, X, ArrowUpRight, ShieldCheck, Award, Clock, Sparkles } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import CustomCursor from '../components/CustomCursor.jsx'
import Loader from '../components/Loader.jsx'
import FloatingParticles from '../components/FloatingParticles.jsx'
import { services, gallery, socials, testimonials } from '../data/siteData.js'

const portrait = 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=85'
const spa = 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1400&q=85'
const product = 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1000&q=85'
const productTwo = 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85'

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: .8 } }
}

function Hero() {
  return <section id="home" className="luxury-bg relative min-h-screen overflow-hidden pt-28">
    <FloatingParticles />
    <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-12 px-5 pb-20 lg:grid-cols-[1.05fr_.95fr]">
      <motion.div variants={fadeUp} initial="hidden" animate="show" className="relative z-10">
        <p className="mb-5 text-xs font-bold uppercase tracking-[.42em] text-gold">Texas Luxury Esthetics</p>
        <h1 className="font-display text-6xl font-semibold leading-[.9] text-cocoa md:text-8xl">Luxury Skincare. <span className="text-gradient">Timeless Confidence.</span></h1>
        <p className="mt-8 max-w-2xl text-lg leading-9 text-softbrown">Personalized esthetic treatments designed to reveal your healthiest, most radiant skin.</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a href="#booking" className="rounded-full gold-gradient px-8 py-4 text-center font-semibold text-white shadow-2xl shadow-gold/25 transition hover:scale-105">Book Appointment</a>
          <a href="#services" className="rounded-full border border-gold/40 bg-white/60 px-8 py-4 text-center font-semibold text-cocoa transition hover:bg-white hover:shadow-xl">View Services</a>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="relative">
        <div className="absolute -inset-8 rounded-full bg-blush/30 blur-3xl" />
        <img src={portrait} alt="Professional esthetician portrait" className="relative h-145 w-full rounded-[3rem] object-cover shadow-2xl" />
        <motion.div animate={{ y: [0, -18, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="glass absolute -left-5 top-16 rounded-3xl p-5">
          <Sparkles className="mb-2 text-gold" /><p className="font-display text-2xl text-cocoa">Radiant Skin</p><p className="text-sm text-softbrown">Personalized glow plans</p>
        </motion.div>
        <motion.div animate={{ y: [0, 18, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="glass absolute -bottom-4 right-4 rounded-3xl p-5">
          <p className="text-3xl font-bold text-gold">5★</p><p className="text-sm text-softbrown">Luxury client experience</p>
        </motion.div>
      </motion.div>
    </div>
  </section>
}

function About() {
  return <section id="about" className="bg-white py-24">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2">
      <motion.img variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} src={spa} alt="Luxury spa treatment room" className="h-155 w-full rounded-[3rem] object-cover shadow-2xl" />
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-col justify-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[.35em] text-gold">Meet Khalessi</p>
        <h2 className="font-display text-5xl font-semibold text-cocoa md:text-6xl">A refined skincare philosophy built around you.</h2>
        <p className="mt-7 leading-8 text-softbrown">Khalessi blends years of hands-on esthetic experience with a client-first approach to deliver thoughtful, customized treatments. Every facial, peel, consultation, and advanced skin service is designed around your goals, lifestyle, skin history, and comfort.</p>
        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          {[['Certifications', ShieldCheck], ['Experience', Award], ['Client-First', Clock]].map(([text, Icon]) => <div key={text} className="glass rounded-3xl p-5 text-center"><Icon className="mx-auto mb-3 text-gold"/><p className="font-semibold">{text}</p></div>)}
        </div>
      </motion.div>
    </div>
  </section>
}

function Services() {
  return <section id="services" className="luxury-bg py-24">
    <div className="mx-auto max-w-7xl px-5">
      <SectionTitle eyebrow="Signature Menu" title="Luxury Esthetic Services" text="From restorative facials to advanced skin therapies, every treatment is elevated, intentional, and tailored to your skin." />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map(({ category, items, icon: Icon }, idx) => <motion.div key={category} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * .05 }} whileHover={{ y: -8 }} className="glass rounded-4xl p-7">
          <Icon className="mb-5 h-10 w-10 text-gold" />
          <h3 className="font-display text-3xl font-semibold text-cocoa">{category}</h3>
          <div className="mt-5 grid gap-2">
            {items.map((item) => <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/45 px-4 py-2 text-sm text-softbrown"><span className="h-1.5 w-1.5 rounded-full bg-gold" />{item}</div>)}
          </div>
        </motion.div>)}
      </div>
    </div>
  </section>
}

function Products() {
  return <section id="products" className="bg-white py-24">
    <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
      <div>
        <SectionTitle eyebrow="Retail Collection" title="Professional Skincare Products" text="I proudly retail premium skincare products from ONLY YOURX. Products are sold directly through social media inquiries." />
        <div className="grid gap-4 sm:grid-cols-2">
          {['Corrective serums','Barrier repair','Brightening support','Post-treatment care'].map((x) => <div key={x} className="glass rounded-3xl p-5"><p className="font-semibold text-cocoa">{x}</p><p className="mt-2 text-sm text-softbrown">Curated benefits for long-term glow and treatment results.</p></div>)}
        </div>
        <a href="#social" className="mt-8 inline-flex rounded-full gold-gradient px-7 py-4 font-semibold text-white">Contact me through social media</a>
      </div>
      <div className="grid grid-cols-2 gap-5">
        <img src={product} alt="Luxury skincare products" className="mt-16 h-110 rounded-[2.5rem] object-cover shadow-2xl" />
        <img src={productTwo} alt="Premium skincare product bottle" className="h-110 rounded-[2.5rem] object-cover shadow-2xl" />
      </div>
    </div>
  </section>
}

function SocialHub() {
  const allSocialsValue = socials.map(({ name, url }) => `${name}: ${url}`).join('\n')
  return <section id="social" className="luxury-bg py-24">
    <div className="mx-auto max-w-7xl px-5">
      <SectionTitle eyebrow="Connect" title="Luxury Social Hub" text="Scan, follow, and message directly for product inquiries, treatment updates, and skincare education." />
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass mb-10 rounded-[2.5rem] p-8 text-center">
        <p className="text-sm uppercase tracking-[.3em] text-gold">All socials in one scan</p>
        <h3 className="mt-3 font-display text-4xl font-semibold text-cocoa">Scan this QR for every profile</h3>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-softbrown">One QR code contains every social link so your visitors can open all profiles from a single scan.</p>
        <div className="mx-auto mt-8 h-64 w-64 rounded-4xl bg-white p-6 shadow-xl">
          <QRCodeSVG value={allSocialsValue} size={232} className="h-full w-full" />
        </div>
      </motion.div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
        {socials.map(({ name, username, url, icon: Icon }) => <motion.a whileHover={{ y: -10, scale: 1.02 }} href={url} target="_blank" rel="noreferrer" key={name} className="glass rounded-4xl p-6 text-center">
          <Icon className="mx-auto mb-4 h-9 w-9 text-gold" />
          <h3 className="font-display text-2xl text-cocoa">{name}</h3>
          <p className="mb-4 text-sm text-softbrown">{username}</p>
          <span className="mb-5 inline-flex rounded-full border border-gold/30 px-5 py-2 text-sm font-semibold">Follow</span>
        </motion.a>)}
      </div>
    </div>
  </section>
}

function Gallery() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)
  const cats = ['All', ...new Set(gallery.map(g => g.category))]
  const images = active === 'All' ? gallery : gallery.filter(g => g.category === active)
  return <section id="gallery" className="bg-white py-24">
    <div className="mx-auto max-w-7xl px-5">
      <SectionTitle eyebrow="Results" title="Before & After Gallery" text="Browse transformation categories with a luxury masonry layout and immersive image preview." />
      <div className="mb-10 flex gap-3 overflow-x-auto pb-2 no-scrollbar">{cats.map(cat => <button onClick={() => setActive(cat)} key={cat} className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold ${active === cat ? 'gold-gradient text-white' : 'bg-cream text-cocoa'}`}>{cat}</button>)}</div>
      <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
        {images.map((img, i) => <motion.button layout key={img.src} onClick={() => setLightbox(img)} className="group mb-5 block overflow-hidden rounded-4xl bg-cream text-left shadow-lg">
          <img src={img.src} alt={`${img.category} skincare result`} className={`w-full object-cover transition duration-700 group-hover:scale-110 ${i % 2 ? 'h-96' : 'h-72'}`} />
          <p className="p-4 font-semibold text-cocoa">{img.category}</p>
        </motion.button>)}
      </div>
    </div>
    <AnimatePresence>{lightbox && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-80 grid place-items-center bg-cocoa/80 p-5" onClick={() => setLightbox(null)}><button aria-label="Close lightbox" className="absolute right-6 top-6 text-white"><X/></button><img src={lightbox.src} alt="Expanded gallery result" className="max-h-[85vh] rounded-4xl object-contain" /></motion.div>}</AnimatePresence>
  </section>
}

function Testimonials() {
  const [index, setIndex] = useState(0)
  const t = testimonials[index]
  const next = () => setIndex((index + 1) % testimonials.length)
  const prev = () => setIndex((index - 1 + testimonials.length) % testimonials.length)
  return <section className="luxury-bg py-24">
    <SectionTitle eyebrow="Client Love" title="Luxury Testimonials" text="Real stories from clients who trusted the process and invested in healthier skin." />
    <div className="mx-auto max-w-3xl px-5 text-center">
      <AnimatePresence mode="wait"><motion.div key={t.name} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="glass rounded-[2.5rem] p-10">
        <img src={t.img} alt={t.name} className="mx-auto mb-5 h-20 w-20 rounded-full object-cover" />
        <div className="mb-5 flex justify-center gap-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="fill-gold text-gold" size={18}/>)}</div>
        <p className="font-display text-3xl leading-snug text-cocoa">“{t.text}”</p><p className="mt-5 font-semibold text-gold">{t.name}</p>
      </motion.div></AnimatePresence>
      <div className="mt-6 flex justify-center gap-4"><button onClick={prev} className="rounded-full bg-white p-4 shadow"><ChevronLeft/></button><button onClick={next} className="rounded-full bg-white p-4 shadow"><ChevronRight/></button></div>
    </div>
  </section>
}

function Booking() {
  return <section id="booking" className="bg-white py-24">
    <div className="mx-auto max-w-5xl px-5">
      <SectionTitle eyebrow="Reserve" title="Book Your Luxury Experience" text="Share your preferred treatment, date, and skincare goals. This demo form is ready to connect to your booking backend or email service." />
      <form onSubmit={(e) => e.preventDefault()} className="glass grid gap-5 rounded-[2.5rem] p-6 md:grid-cols-2 md:p-10">
        {['Full Name','Email','Phone Number','Preferred Date','Preferred Time'].map((p) => <input key={p} type={p.includes('Date') ? 'date' : p.includes('Time') ? 'time' : p === 'Email' ? 'email' : 'text'} placeholder={p} aria-label={p} className="rounded-2xl border border-gold/20 bg-white/70 px-5 py-4 outline-none focus:border-gold" />)}
        <select aria-label="Service Selection" className="rounded-2xl border border-gold/20 bg-white/70 px-5 py-4 outline-none focus:border-gold"><option>Service Selection</option>{services.flatMap(s => s.items).map(i => <option key={i}>{i}</option>)}</select>
        <textarea placeholder="Message" aria-label="Message" className="min-h-36 rounded-2xl border border-gold/20 bg-white/70 px-5 py-4 outline-none focus:border-gold md:col-span-2" />
        <button className="gold-gradient rounded-full px-8 py-4 font-semibold text-white md:col-span-2">Book Your Luxury Experience</button>
      </form>
    </div>
  </section>
}

function FAQ() {
  const qs = ['How often should I get a facial?','What treatment is best for acne?','Does microneedling hurt?','What should I do after a chemical peel?','How long do results last?','What skincare products do you recommend?']
  return <section id="faq" className="luxury-bg py-24"><div className="mx-auto max-w-4xl px-5"><SectionTitle eyebrow="Questions" title="Skincare FAQ" />{qs.map((q, i) => <details key={q} className="mb-4 rounded-3xl bg-white/65 p-6 shadow-sm"><summary className="font-display text-2xl font-semibold text-cocoa">{q}</summary><p className="mt-4 leading-7 text-softbrown">Every answer depends on your skin type, goals, and treatment history. During your consultation, Khalessi will recommend a personalized plan and aftercare routine for your best results.</p></details>)}</div></section>
}

function Contact() {
  return <section id="contact" className="bg-white py-24"><div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2"><div><SectionTitle eyebrow="Visit" title="Contact BESITOSLASHSPA" text="Texas, USA. Monday - Saturday. Sunday Closed." /><div className="grid gap-4"><p className="glass rounded-3xl p-5"><MapPin className="mr-3 inline text-gold"/>Edinburg ,Texas, United States</p><p className="glass rounded-3xl p-5"><Phone className="mr-3 inline text-gold"/>+1 (956) 713-3475</p><p className="glass rounded-3xl p-5"><Mail className="mr-3 inline text-gold"/>besitoslashandspa@gmail.com</p></div></div><iframe className='rounded-xl' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114410.89869299272!2d-98.24462549239075!3d26.347843983850865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8665a2223e8635c3%3A0x89ef181150dac144!2sEdinburg%2C%20TX%2C%20USA!5e0!3m2!1sen!2ssa!4v1780671080530!5m2!1sen!2ssa" width="600" height="600"  allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div></section>
}

function Footer() {
  return (
    <footer className="bg-cocoa px-5 py-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        {/* Brand */}
        <div>
          <p className="font-display text-2xl tracking-[.2em]">
            KHALESSIINTEXAS
          </p>
          <p className="mt-4 text-white/60">
            Luxury skincare and esthetic treatments in Texas.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold">Quick Links</h4>

          {["About", "Services", "Booking", "Contact"].map((x) => (
            <a
              key={x}
              href={`#${x.toLowerCase()}`}
              className="mt-3 block text-white/60 transition hover:text-white"
            >
              {x}
            </a>
          ))}
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold">Services</h4>

          {["Facials", "Microneedling", "Dermaplaning", "Waxing"].map((x) => (
            <p key={x} className="mt-3 text-white/60">
              {x}
            </p>
          ))}
        </div>

        {/* Socials */}
        <div>
          <h4 className="font-semibold">Social</h4>

          {socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center gap-2 text-white/60 transition hover:text-white"
            >
              {s.name}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-sm text-white/50">
        © 2026 KHALESSIINTEXAS. All Rights Reserved.
      </p>
    </footer>
  );
}

export default function Home() {
  return <>
    <Loader />
    <CustomCursor />
    <Navbar />
    <Hero />
    <About />
    <Services />
    <Products />
    <SocialHub />
    <Gallery />
    <Testimonials />
    <Booking />
    <FAQ />
    <Contact />
    <Footer />
  </>
}
