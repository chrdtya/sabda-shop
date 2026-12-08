import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart, Minus, Plus } from 'lucide-react'
import { discountPct, getProduct, products } from '../data/products'
import { collections } from '../data/collections'
import { useCart } from '../store/cartStore'
import { formatRupiah } from '../utils/currency'
import ProductGallery from '../components/product/ProductGallery'
import ProductGrid from '../components/product/ProductGrid'
import { Reveal } from '../components/ui/Reveal'
import Seo from '../components/ui/Seo'
import { toast } from '../components/ui/Toast'
import NotFound from './NotFound'

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="group border-b border-line">
      <summary className="flex justify-between items-center py-4 cursor-pointer list-none text-[12px] uppercase tracking-[0.14em]">
        {title}<span className="transition-transform group-open:rotate-45 text-lg leading-none">+</span>
      </summary>
      <div className="pb-5 text-[14px] text-charcoal/80 leading-relaxed">{children}</div>
    </details>
  )
}

export default function ProductDetail() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  return product ? <Detail key={product.id} slug={slug} /> : <NotFound />
}

function Detail({ slug }: { slug: string }) {
  const product = getProduct(slug)!
  const [vi, setVi] = useState(0)
  const [qty, setQty] = useState(1)
  const { add, open, toggleWish } = useCart()
  const wished = useCart((s) => s.wishlist.includes(product.id))
  const v = product.variants[vi]
  const coll = collections.find((c) => c.id === product.collection)
  const off = vi === 0 ? discountPct(product) : 0
  const related = products.filter((p) => p.id !== product.id && (p.collection === product.collection || p.category === product.category)).slice(0, 4)

  const addToCart = (buyNow = false) => {
    add({ productId: product.id, slug: product.slug, name: product.name, variant: v.label, price: v.price }, qty)
    if (buyNow) open(); else toast(`${qty} × ${product.name} (${v.label}) ditambahkan`)
  }

  return (
    <>
      <Seo title={product.name} description={`${product.short} ${formatRupiah(v.price)}. Pesan via WhatsApp.`} />
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 pt-6 md:pt-10 pb-20">
        <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.14em] text-muted mb-6 flex gap-2 flex-wrap">
          <Link to="/" className="hover:text-charcoal">Home</Link><span>/</span>
          <Link to="/shop" className="hover:text-charcoal">Shop</Link><span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-charcoal">{product.category}</Link>
        </nav>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-7 min-w-0"><ProductGallery product={product} /></div>
          <div className="lg:col-span-5 min-w-0 lg:sticky lg:top-28 self-start">
            {coll && <Link to={`/shop?collection=${coll.id}`} className="text-[11px] uppercase tracking-label text-accent">{coll.name}</Link>}
            <h1 className="mt-3 font-serif font-light text-[40px] md:text-[56px] leading-[1]">{product.name}</h1>
            <p className="mt-4 text-[15px] text-charcoal/80 leading-relaxed">{product.short}</p>
            <div className="mt-6 flex items-baseline gap-3">
              <p className="text-[22px] tabular-nums">{formatRupiah(v.price)}</p>
              {off > 0 && product.compareAt && <><p className="text-muted line-through tabular-nums">{formatRupiah(product.compareAt)}</p><span className="bg-charcoal text-ivory text-[10px] uppercase tracking-[0.12em] px-2 py-1">−{off}%</span></>}
            </div>

            <fieldset className="mt-8">
              <legend className="text-[11px] uppercase tracking-label text-muted mb-3">Ukuran</legend>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((x, i) => (
                  <button key={x.label} onClick={() => setVi(i)} aria-pressed={vi === i}
                    className={`px-5 py-3 text-[13px] border transition-colors ${vi === i ? 'border-charcoal bg-charcoal text-ivory' : 'border-line hover:border-charcoal'}`}>
                    {x.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-6">
              <p className="text-[11px] uppercase tracking-label text-muted mb-3" id="qty-label">Jumlah</p>
              <div className="inline-flex items-center border border-line" role="group" aria-labelledby="qty-label">
                <button className="p-3.5 hover:bg-beige disabled:opacity-30" aria-label="Kurangi jumlah" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus size={14} /></button>
                <span className="w-10 text-center tabular-nums" aria-live="polite">{qty}</span>
                <button className="p-3.5 hover:bg-beige" aria-label="Tambah jumlah" onClick={() => setQty((q) => Math.min(99, q + 1))}><Plus size={14} /></button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-[1fr_auto] gap-2">
              <button onClick={() => addToCart(false)} className="bg-charcoal text-ivory py-4 text-[12px] uppercase tracking-[0.14em] hover:bg-black transition-colors">
                Tambah ke Keranjang · {formatRupiah(v.price * qty)}
              </button>
              <button onClick={() => toggleWish(product.id)} aria-pressed={wished} aria-label={wished ? 'Hapus dari wishlist' : 'Simpan ke wishlist'} className="border border-line px-4 hover:border-charcoal">
                <Heart size={18} strokeWidth={1.4} className={wished ? 'fill-charcoal' : ''} />
              </button>
              <button onClick={() => addToCart(true)} className="col-span-2 border border-charcoal py-4 text-[12px] uppercase tracking-[0.14em] hover:bg-charcoal hover:text-ivory transition-colors">Buy Now</button>
            </div>
            <p className="mt-4 text-[12px] text-muted leading-relaxed">Pesanan dikonfirmasi via WhatsApp. Gratis ongkir untuk pesanan di atas Rp750.000.</p>

            <div className="mt-10 border-t border-line">
              <Accordion title="Deskripsi" defaultOpen>{product.description}</Accordion>
              <Accordion title="Cara Pakai">{product.ritual}</Accordion>
              <Accordion title="Bahan Utama"><ul className="list-disc pl-5 space-y-1">{product.ingredients.map((i) => <li key={i}>{i}</li>)}</ul></Accordion>
              <Accordion title="Pengiriman">Dikirim dari Yogyakarta 1–2 hari kerja setelah pembayaran dikonfirmasi admin. Ongkir dihitung sesuai alamat dan disampaikan via WhatsApp.</Accordion>
            </div>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="border-t border-line">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-28">
            <Reveal><h2 className="font-serif font-light text-[34px] md:text-[48px] mb-10 md:mb-14">Lengkapi ritual Anda</h2></Reveal>
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  )
}
