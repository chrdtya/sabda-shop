import { products } from '../../data/products'
import ProductGrid from '../product/ProductGrid'
import SectionHead from './SectionHead'

export default function BestSellers() {
  return (
    <section className="bg-beige/50 border-y border-line">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-32">
        <SectionHead eyebrow="Best Sellers" title="Yang selalu kembali dipesan." link={{ to: '/shop', label: 'Belanja semua' }} />
        <ProductGrid products={products.filter((p) => p.bestSeller).slice(0, 4)} />
      </div>
    </section>
  )
}
