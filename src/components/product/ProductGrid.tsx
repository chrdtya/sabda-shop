import { motion } from 'framer-motion'
import type { Product } from '../../data/products'
import ProductCard from './ProductCard'
import { stagger } from '../ui/Reveal'

export default function ProductGrid({ products, cols = 4 }: { products: Product[]; cols?: 3 | 4 }) {
  return (
    <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}
      className={`grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-6 md:gap-y-14 ${cols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </motion.div>
  )
}
