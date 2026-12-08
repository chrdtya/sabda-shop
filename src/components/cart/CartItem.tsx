import { Link } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
import { getProduct } from '../../data/products'
import { useCart, type CartLine } from '../../store/cartStore'
import { formatRupiah } from '../../utils/currency'
import ProductArt from '../ui/ProductArt'

export default function CartItem({ line }: { line: CartLine }) {
  const setQty = useCart((s) => s.setQty)
  const remove = useCart((s) => s.remove)
  const close = useCart((s) => s.close)
  const product = getProduct(line.slug)
  return (
    <li className="flex gap-4 py-5 border-b border-line">
      <Link to={`/product/${line.slug}`} onClick={close} className="w-20 shrink-0 aspect-[4/5] overflow-hidden bg-beige">
        {product && <ProductArt art={product.art} title={line.name} className="h-full w-full" />}
      </Link>
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex justify-between gap-3">
          <div className="min-w-0">
            <p className="font-serif text-[18px] leading-snug">{line.name}</p>
            <p className="text-[12px] text-muted mt-0.5">Varian: {line.variant}</p>
          </div>
          <p className="text-[14px] tabular-nums shrink-0">{formatRupiah(line.price * line.quantity)}</p>
        </div>
        <div className="mt-auto pt-3 flex items-center justify-between">
          <div className="flex items-center border border-line">
            <button className="p-2 hover:bg-beige" aria-label={`Kurangi jumlah ${line.name}`} onClick={() => setQty(line.key, line.quantity - 1)}><Minus size={13} /></button>
            <span className="w-8 text-center text-[13px] tabular-nums" aria-live="polite">{line.quantity}</span>
            <button className="p-2 hover:bg-beige" aria-label={`Tambah jumlah ${line.name}`} onClick={() => setQty(line.key, line.quantity + 1)}><Plus size={13} /></button>
          </div>
          <button onClick={() => remove(line.key)} className="text-[11px] uppercase tracking-[0.14em] text-muted hover:text-charcoal underline underline-offset-4">Hapus</button>
        </div>
      </div>
    </li>
  )
}
