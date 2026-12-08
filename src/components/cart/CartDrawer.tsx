import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { storeConfig } from '../../config/store'
import { cartCount, cartSubtotal, useCart } from '../../store/cartStore'
import { formatRupiah } from '../../utils/currency'
import CartItem from './CartItem'
import WhatsAppCheckout from '../checkout/WhatsAppCheckout'

export default function CartDrawer() {
  const { isOpen, close, lines } = useCart()
  const [step, setStep] = useState<'cart' | 'checkout'>('cart')
  const subtotal = cartSubtotal(lines)
  const remaining = storeConfig.freeShippingThreshold - subtotal

  useEffect(() => { if (!isOpen) setTimeout(() => setStep('cart'), 400) }, [isOpen])
  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [isOpen, close])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <div className="absolute inset-0 bg-charcoal/35" onClick={close} aria-hidden />
          <motion.aside role="dialog" aria-modal="true" aria-label="Keranjang belanja"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 w-full sm:w-[440px] bg-ivory flex flex-col">
            <div className="flex items-center justify-between px-6 h-16 border-b border-line shrink-0">
              <p className="text-[12px] uppercase tracking-[0.16em]">{step === 'cart' ? `Keranjang (${cartCount(lines)})` : 'Checkout'}</p>
              <button onClick={close} className="p-2 -mr-2" aria-label="Tutup keranjang"><X size={20} strokeWidth={1.4} /></button>
            </div>

            {lines.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
                <p className="font-serif text-[30px]">Keranjang masih kosong.</p>
                <p className="mt-3 text-[14px] text-muted">Mulai dari ritual favorit kami, atau jelajahi seluruh koleksi.</p>
                <Link to="/shop" onClick={close} className="mt-8 bg-charcoal text-ivory px-8 py-3.5 text-[12px] uppercase tracking-[0.14em]">Lihat Produk</Link>
              </div>
            ) : step === 'checkout' ? (
              <WhatsAppCheckout onBack={() => setStep('cart')} />
            ) : (
              <>
                <div className="px-6 py-3 bg-beige/60 text-[12px] text-charcoal/80 shrink-0">
                  {remaining > 0 ? <>Tambah <strong>{formatRupiah(remaining)}</strong> lagi untuk gratis ongkir.</> : <>Pesanan Anda memenuhi syarat <strong>gratis ongkir</strong>.</>}
                  <div className="mt-2 h-px bg-line relative"><div className="absolute inset-y-0 left-0 bg-charcoal transition-all duration-700" style={{ width: `${Math.min(100, (subtotal / storeConfig.freeShippingThreshold) * 100)}%`, height: 1 }} /></div>
                </div>
                <ul className="flex-1 overflow-y-auto px-6">
                  {lines.map((l) => <CartItem key={l.key} line={l} />)}
                </ul>
                <div className="border-t border-line px-6 py-5 shrink-0">
                  <div className="flex justify-between text-[14px]"><span>Subtotal</span><span className="tabular-nums">{formatRupiah(subtotal)}</span></div>
                  <div className="flex justify-between text-[13px] text-muted mt-1"><span>Ongkir</span><span>{remaining <= 0 ? 'Gratis · dikonfirmasi admin' : 'Konfirmasi admin'}</span></div>
                  <div className="flex justify-between text-[16px] mt-3 pt-3 border-t border-line"><span>Total</span><span className="tabular-nums">{formatRupiah(subtotal)}</span></div>
                  <button onClick={() => setStep('checkout')} className="mt-4 w-full bg-charcoal text-ivory py-4 text-[12px] uppercase tracking-[0.14em] hover:bg-black transition-colors">Checkout via WhatsApp</button>
                  <button onClick={close} className="mt-2 w-full py-3 text-[12px] uppercase tracking-[0.14em] underline underline-offset-4 text-charcoal/80">Lanjut Belanja</button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
