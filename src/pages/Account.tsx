import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../store/cartStore'
import ProductGrid from '../components/product/ProductGrid'
import { Eyebrow } from '../components/ui/Reveal'
import Seo from '../components/ui/Seo'
import { storeConfig } from '../config/store'

export default function Account() {
  const wishlist = useCart((s) => s.wishlist)
  const list = products.filter((p) => wishlist.includes(p.id))
  return (
    <div className="mx-auto max-w-[1440px] px-5 md:px-10 pt-12 md:pt-20 pb-24">
      <Seo title="Akun & Wishlist" />
      <Eyebrow>Akun</Eyebrow>
      <h1 className="mt-3 font-serif font-light text-[48px] md:text-[80px] leading-[0.95]">Wishlist Anda</h1>
      <p className="mt-4 max-w-lg text-[14px] text-muted leading-relaxed">
        Wishlist tersimpan di perangkat ini. Riwayat pesanan dan status pengiriman dikelola langsung oleh admin melalui{' '}
        <a href={`https://wa.me/${storeConfig.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-charcoal">WhatsApp</a>.
      </p>
      <div className="mt-12">
        {list.length ? <ProductGrid products={list} /> : (
          <div className="border-t border-line py-20 text-center">
            <p className="font-serif text-[28px]">Belum ada produk tersimpan.</p>
            <p className="mt-2 text-[14px] text-muted">Ketuk ikon hati pada produk untuk menyimpannya di sini.</p>
            <Link to="/shop" className="inline-block mt-8 border border-charcoal px-7 py-3 text-[12px] uppercase tracking-[0.14em] hover:bg-charcoal hover:text-ivory">Jelajahi Produk</Link>
          </div>
        )}
      </div>
    </div>
  )
}
