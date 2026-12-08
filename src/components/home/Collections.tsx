import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { collections } from '../../data/collections'
import { products } from '../../data/products'
import ProductArt from '../ui/ProductArt'
import { item, stagger } from '../ui/Reveal'
import SectionHead from './SectionHead'

export default function Collections() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-32">
      <SectionHead eyebrow="Featured Collections" title="Empat ritual, satu kebiasaan baik." link={{ to: '/collections', label: 'Semua koleksi' }} />
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {collections.map((c, i) => (
          <motion.div key={c.id} variants={item} className={`min-w-0 ${i % 2 === 1 ? 'lg:mt-16' : ''}`}>
            <Link to={`/shop?collection=${c.id}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden">
                <ProductArt art={c.art} title={c.name} className="absolute inset-0 h-full w-full transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]" />
                <span className="absolute top-3 left-3 bg-ivory/90 px-2 py-1 text-[10px] uppercase tracking-label text-charcoal">0{i + 1}</span>
              </div>
              <div className="pt-4">
                <h3 className="font-serif text-[22px] md:text-[28px] leading-tight flex items-center gap-2">
                  {c.name}<span className="inline-block transition-transform duration-500 group-hover:translate-x-1.5">→</span>
                </h3>
                <p className="mt-1.5 text-[13px] text-muted leading-relaxed hidden sm:block">{c.blurb}</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted">{products.filter((p) => p.collection === c.id).length} produk</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
