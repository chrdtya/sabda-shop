import { Link } from 'react-router-dom'
import { collections } from '../data/collections'
import { products } from '../data/products'
import ProductArt from '../components/ui/ProductArt'
import { Eyebrow, Reveal } from '../components/ui/Reveal'
import Seo from '../components/ui/Seo'
import { formatRupiah } from '../utils/currency'

export default function CollectionsPage() {
  return (
    <>
      <Seo title="Collections" description="Empat koleksi ritual Sabda Atelier: Pagi, Malam, Mandi, dan Ruang Teduh." />
      <section className="mx-auto max-w-[1440px] px-5 md:px-10 pt-12 md:pt-20 pb-10">
        <Eyebrow>Collections</Eyebrow>
        <h1 className="mt-3 font-serif font-light text-[48px] md:text-[88px] leading-[0.95]">Disusun per ritual.</h1>
      </section>
      {collections.map((c, i) => {
        const items = products.filter((p) => p.collection === c.id)
        return (
          <section key={c.id} className="border-t border-line">
            <div className={`mx-auto max-w-[1440px] px-5 md:px-10 py-14 md:py-24 grid md:grid-cols-2 gap-8 md:gap-16 items-center`}>
              <Reveal className={`aspect-[4/5] md:aspect-[5/6] overflow-hidden group ${i % 2 ? 'md:order-2' : ''}`}>
                <Link to={`/shop?collection=${c.id}`} aria-label={c.name}><ProductArt art={c.art} title={c.name} className="h-full w-full transition-transform duration-[1400ms] group-hover:scale-105" /></Link>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-[11px] uppercase tracking-label text-muted">0{i + 1} / 0{collections.length}</p>
                <h2 className="mt-3 font-serif font-light text-[40px] md:text-[64px] leading-none">{c.name}</h2>
                <p className="mt-4 text-[15px] text-charcoal/80 max-w-md leading-relaxed">{c.blurb}</p>
                <ul className="mt-8 border-t border-line">
                  {items.map((p) => (
                    <li key={p.id} className="border-b border-line">
                      <Link to={`/product/${p.slug}`} className="flex justify-between gap-4 py-3.5 text-[14px] hover:text-accent transition-colors">
                        <span>{p.name}</span><span className="tabular-nums text-muted">{formatRupiah(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link to={`/shop?collection=${c.id}`} className="inline-block mt-8 bg-charcoal text-ivory px-7 py-3.5 text-[12px] uppercase tracking-[0.14em] hover:bg-black">Belanja {c.name}</Link>
              </Reveal>
            </div>
          </section>
        )
      })}
    </>
  )
}
