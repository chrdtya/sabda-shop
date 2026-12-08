import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Plus } from 'lucide-react'
import type { Product } from '../../data/products'
import { discountPct } from '../../data/products'
import { useCart } from '../../store/cartStore'
import { formatRupiah } from '../../utils/currency'
import ProductArt from '../ui/ProductArt'
import { item } from '../ui/Reveal'
import { toast } from '../ui/Toast'

export default function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add)
  const wished = useCart((s) => s.wishlist.includes(product.id))
  const toggleWish = useCart((s) => s.toggleWish)
  const off = discountPct(product)
  const v = product.variants[0]

  const quickAdd = () => {
    add({ productId: product.id, slug: product.slug, name: product.name, variant: v.label, price: v.price })
    toast(`${product.name} (${v.label}) ditambahkan ke keranjang`)
  }

  return (
    <motion.article variants={item} className="group min-w-0">
      <div className="relative overflow-hidden bg-beige aspect-[4/5]">
        <Link to={`/product/${product.slug}`} aria-label={product.name} className="block h-full">
          <ProductArt art={product.art} title={product.name} className="absolute inset-0 h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]" />
          <ProductArt art={product.altArt} title={`${product.name}, tampilan lain`} plinth={false}
            className="absolute inset-0 h-full w-full opacity-0 scale-[1.12] transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-[1.06] hidden md:block" />
        </Link>
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {off > 0 && <span className="bg-charcoal text-ivory text-[10px] tracking-[0.12em] uppercase px-2 py-1">−{off}%</span>}
          {product.isNew && <span className="bg-ivory text-charcoal text-[10px] tracking-[0.12em] uppercase px-2 py-1">Baru</span>}
        </div>
        <button onClick={() => toggleWish(product.id)} aria-pressed={wished} aria-label={wished ? `Hapus ${product.name} dari wishlist` : `Simpan ${product.name} ke wishlist`}
          className="absolute top-2 right-2 p-2 rounded-full bg-ivory/85 backdrop-blur text-charcoal hover:bg-ivory">
          <Heart size={17} strokeWidth={1.4} className={wished ? 'fill-charcoal' : ''} />
        </button>
        <button onClick={quickAdd}
          className="absolute inset-x-3 bottom-3 bg-ivory/95 text-charcoal text-[11px] uppercase tracking-[0.14em] py-3 flex items-center justify-center gap-2
                     md:translate-y-[calc(100%+12px)] md:group-hover:translate-y-0 md:group-focus-within:translate-y-0 transition-transform duration-500 ease-out hover:bg-charcoal hover:text-ivory">
          <Plus size={14} strokeWidth={1.5} /> Quick Add <span className="hidden sm:inline">· {v.label}</span>
        </button>
      </div>
      <div className="pt-4 flex justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-label text-muted">{product.category}</p>
          <h3 className="mt-1 font-serif text-[19px] md:text-[21px] leading-snug"><Link to={`/product/${product.slug}`} className="hover:text-accent transition-colors">{product.name}</Link></h3>
        </div>
        <div className="text-right shrink-0 text-[14px] tabular-nums pt-4">
          <p>{formatRupiah(product.price)}</p>
          {product.compareAt && <p className="text-muted line-through text-[12px]">{formatRupiah(product.compareAt)}</p>}
        </div>
      </div>
    </motion.article>
  )
}
