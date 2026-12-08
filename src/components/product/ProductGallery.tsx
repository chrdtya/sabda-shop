import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Product } from '../../data/products'
import ProductArt from '../ui/ProductArt'

export default function ProductGallery({ product }: { product: Product }) {
  const views = [
    { key: 'a', node: (c: string) => <ProductArt art={product.art} title={product.name} className={c} /> },
    { key: 'b', node: (c: string) => <ProductArt art={product.altArt} title={`${product.name}, tampilan studio`} plinth={false} className={c} /> },
    { key: 'c', node: (c: string) => <ProductArt art={{ ...product.art, bg: product.altArt.bg }} title={`${product.name}, detail`} shadowLight={false} className={`${c} scale-[1.6] origin-[50%_62%]`} /> },
  ]
  const [i, setI] = useState(0)
  return (
    <div className="flex flex-col-reverse md:flex-row gap-3 md:gap-4">
      <div className="flex md:flex-col gap-2 md:gap-3 md:w-20 shrink-0" role="tablist" aria-label="Galeri produk">
        {views.map((v, idx) => (
          <button key={v.key} role="tab" aria-selected={i === idx} aria-label={`Gambar ${idx + 1}`} onClick={() => setI(idx)}
            className={`relative w-16 md:w-full aspect-[4/5] overflow-hidden bg-beige transition-opacity ${i === idx ? 'opacity-100 ring-1 ring-charcoal ring-offset-2 ring-offset-ivory' : 'opacity-60 hover:opacity-100'}`}>
            {v.node('absolute inset-0 h-full w-full')}
          </button>
        ))}
      </div>
      <div className="relative flex-1 min-w-0 aspect-[4/5] overflow-hidden bg-beige">
        <AnimatePresence mode="wait">
          <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            {views[i].node('h-full w-full')}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
