import { Link } from 'react-router-dom'
import { getProduct } from '../../data/products'
import ProductArt from '../ui/ProductArt'
import { Eyebrow, Reveal } from '../ui/Reveal'

export default function BrandStory() {
  const p = getProduct('minyak-rambut-urang-aring')!
  return (
    <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-36 grid md:grid-cols-12 gap-10 md:gap-6 items-center">
      <Reveal className="md:col-span-5 md:col-start-1 order-2 md:order-1">
        <Eyebrow>Cerita Kami</Eyebrow>
        <p className="mt-6 font-serif font-light text-[30px] md:text-[44px] leading-[1.12]">
          “Nenek saya merawat rambutnya dengan urang-aring dan kemiri. Sabda lahir dari keinginan sederhana: membawa kebiasaan itu pulang, dengan cara yang jujur.”
        </p>
        <p className="mt-6 text-[13px] uppercase tracking-[0.14em] text-muted">— Laras Wening, pendiri</p>
        <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
          {[['2019', 'Berdiri di Yogyakarta'], ['14', 'Mitra petani & perajin'], ['≤300', 'Unit per batch']].map(([n, l]) => (
            <div key={l}><p className="font-serif text-[30px] md:text-[38px] leading-none">{n}</p><p className="mt-2 text-[12px] text-muted leading-snug">{l}</p></div>
          ))}
        </div>
        <Link to="/about" className="inline-block mt-10 text-[12px] uppercase tracking-[0.14em] link-underline pb-1">Baca cerita lengkap</Link>
      </Reveal>
      <Reveal className="md:col-span-6 md:col-start-7 order-1 md:order-2" y={40}>
        <div className="relative aspect-[4/5] overflow-hidden">
          <ProductArt art={{ ...p.art, bg: '#D9CFBE' }} title="Atelier Sabda" className="h-full w-full" />
        </div>
      </Reveal>
    </section>
  )
}
