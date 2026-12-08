import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { cartCount, useCart } from '../../store/cartStore'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/collections', label: 'Collections' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const count = useCart((s) => cartCount(s.lines))
  const openCart = useCart((s) => s.open)
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const [q, setQ] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const loc = useLocation()
  const nav = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => { setMenu(false); setSearch(false) }, [loc.pathname, loc.search])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { document.body.style.overflow = menu ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [menu])
  useEffect(() => { if (search) setTimeout(() => inputRef.current?.focus(), 50) }, [search])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    nav(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : '/shop')
  }

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-500 ${scrolled ? 'bg-ivory/95 backdrop-blur border-b border-line' : 'bg-ivory border-b border-transparent'}`}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 h-16 md:h-[72px] grid grid-cols-[1fr_auto_1fr] items-center">
        <div className="flex items-center gap-8">
          <button className="md:hidden -ml-2 p-2" aria-label="Buka menu" onClick={() => setMenu(true)}><Menu size={20} strokeWidth={1.4} /></button>
          <nav className="hidden md:flex gap-8" aria-label="Navigasi utama">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}
                className={({ isActive }) => `link-underline text-[12px] uppercase tracking-[0.14em] ${isActive ? 'text-charcoal is-active' : 'text-charcoal/70 hover:text-charcoal'}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <Link to="/" className="font-serif text-[26px] md:text-[30px] tracking-[0.2em] leading-none" aria-label="Sabda Atelier, beranda">SABDA</Link>
        <div className="flex items-center justify-end gap-1 md:gap-3">
          <button className="p-2" aria-label="Cari produk" onClick={() => setSearch((v) => !v)}><Search size={19} strokeWidth={1.4} /></button>
          <Link to="/account" className="p-2 hidden sm:block" aria-label="Akun & wishlist"><User size={19} strokeWidth={1.4} /></Link>
          <button className="p-2 -mr-2 relative" aria-label={`Buka keranjang, ${count} item`} onClick={openCart}>
            <ShoppingBag size={19} strokeWidth={1.4} />
            <AnimatePresence>
              {count > 0 && (
                <motion.span key={count} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}
                  className="absolute top-0.5 right-0 min-w-[17px] h-[17px] px-1 rounded-full bg-charcoal text-ivory text-[10px] leading-[17px] text-center tabular-nums">
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {search && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden border-t border-line bg-ivory">
            <form onSubmit={submit} role="search" className="mx-auto max-w-[1440px] px-5 md:px-10 py-5 flex items-center gap-4">
              <label htmlFor="nav-search" className="sr-only">Cari produk</label>
              <Search size={18} strokeWidth={1.4} className="text-muted shrink-0" />
              <input id="nav-search" ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="Cari serum, lulur, lilin…" className="flex-1 min-w-0 bg-transparent font-serif text-2xl md:text-3xl placeholder:text-muted/60 outline-none" />
              <button type="submit" className="text-[11px] uppercase tracking-label border-b border-charcoal pb-0.5">Cari</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menu && (
          <motion.div className="fixed inset-0 z-50 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-charcoal/30" onClick={() => setMenu(false)} />
            <motion.aside role="dialog" aria-modal="true" aria-label="Menu" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-y-0 left-0 w-[86%] max-w-sm bg-ivory flex flex-col">
              <div className="flex items-center justify-between px-5 h-16 border-b border-line">
                <span className="font-serif text-2xl tracking-[0.2em]">SABDA</span>
                <button className="p-2 -mr-2" aria-label="Tutup menu" onClick={() => setMenu(false)}><X size={20} strokeWidth={1.4} /></button>
              </div>
              <nav className="px-5 pt-8 flex flex-col" aria-label="Navigasi seluler">
                {[...links, { to: '/account', label: 'Account' }].map((l, i) => (
                  <motion.div key={l.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.06 }}>
                    <Link to={l.to} className="block py-3 font-serif text-[34px] leading-tight border-b border-line/70">{l.label}</Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto px-5 py-6 text-[12px] text-muted leading-relaxed">
                Pemesanan dikonfirmasi via WhatsApp.<br />Senin–Sabtu, 09.00–18.00 WIB.
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
