import { products } from '../../data/products'
import ProductGrid from '../product/ProductGrid'
import SectionHead from './SectionHead'

export default function NewArrivals() {
  const list = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4)
  return (
    <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-32">
      <SectionHead eyebrow="New Arrivals" title="Baru dari atelier." link={{ to: '/shop?sort=newest', label: 'Lihat terbaru' }} />
      <ProductGrid products={list} />
    </section>
  )
}
