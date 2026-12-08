import { Link } from 'react-router-dom'
import { getProduct } from '../data/products'
import ProductArt from '../components/ui/ProductArt'
import Advantages from '../components/home/Advantages'
import { Eyebrow, Reveal } from '../components/ui/Reveal'
import Seo from '../components/ui/Seo'
import { storeConfig } from '../config/store'

export default function About() {
  const a = getProduct('lilin-aroma-melati')!, b = getProduct('minyak-wajah-kenanga')!
  const steps = [
    ['Petik', 'Kenanga dari Banyumas, beras hitam dari Sleman, tamanu dari pesisir Pangandaran — dibeli langsung dengan harga yang adil.'],
    ['Racik', 'Formula dikembangkan bersama formulator di Yogyakarta, dibuat dalam batch kecil maksimal 300 unit.'],
    ['Uji', 'Setiap batch melewati uji stabilitas dan pH sebelum dikemas dalam kaca amber yang dapat didaur ulang.'],
  ]
  return (
    <>
      <Seo title="About" description="Cerita Sabda Atelier: perawatan kulit dari botani Nusantara, diracik dalam batch kecil di Yogyakarta." />
      <section className="mx-auto max-w-[1440px] px-5 md:px-10 pt-14 md:pt-24 pb-16">
        <Eyebrow>Tentang Sabda</Eyebrow>
        <h1 className="mt-4 font-serif font-light text-[48px] md:text-[104px] leading-[0.95] max-w-[14ch]">Sabda berarti <em>kata yang ditepati.</em></h1>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 md:px-10 grid md:grid-cols-12 gap-6 pb-20 md:pb-32">
        <Reveal className="md:col-span-7 aspect-[4/3] md:aspect-[16/11] overflow-hidden"><ProductArt art={{ ...a.art, bg: '#D6C9B4' }} title="Lilin di atelier" className="h-full w-full" /></Reveal>
        <Reveal delay={0.15} className="md:col-span-4 md:col-start-9 md:mt-40 aspect-[4/5] overflow-hidden"><ProductArt art={b.altArt} title="Minyak kenanga" plinth={false} className="h-full w-full" /></Reveal>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 md:px-10 grid md:grid-cols-12 gap-10 pb-20 md:pb-32">
        <Reveal className="md:col-span-4"><Eyebrow>Prinsip</Eyebrow></Reveal>
        <Reveal className="md:col-span-8 space-y-6 text-[17px] md:text-[20px] leading-relaxed text-charcoal/85">
          <p>Kami memulai Sabda pada 2019 di sebuah dapur kecil di {storeConfig.city.split(',')[0]}. Tujuannya sederhana: membuat perawatan yang jujur tentang isinya, dengan bahan yang tumbuh di sekitar kita.</p>
          <p>Tidak ada klaim ajaib. Hanya formula yang kami pakai sendiri setiap hari, kemasan yang bisa digunakan ulang, dan hubungan jangka panjang dengan petani serta perajin yang kami kenal namanya.</p>
        </Reveal>
      </section>
      <section className="bg-beige/60 border-y border-line">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-28 grid md:grid-cols-3 gap-10 md:gap-6">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <p className="font-serif text-[64px] leading-none text-accent">0{i + 1}</p>
              <h2 className="mt-4 font-serif text-[30px]">{t}</h2>
              <p className="mt-3 text-[14px] text-muted leading-relaxed max-w-sm">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <Advantages />
      <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-28 text-center">
        <h2 className="font-serif font-light text-[36px] md:text-[56px]">Mulai ritual Anda.</h2>
        <Link to="/shop" className="inline-block mt-8 bg-charcoal text-ivory px-8 py-4 text-[12px] uppercase tracking-[0.14em] hover:bg-black">Belanja Sekarang</Link>
      </section>
    </>
  )
}
