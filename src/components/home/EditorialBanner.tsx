import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { getProduct } from '../../data/products'
import ProductArt from '../ui/ProductArt'
import { Eyebrow, Reveal } from '../ui/Reveal'

export default function EditorialBanner() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const lulur = getProduct('lulur-kunyit-beras')!
  const sabun = getProduct('sabun-mandi-kopi-arang')!
  return (
    <section ref={ref} className="grid md:grid-cols-2 bg-charcoal text-ivory overflow-hidden">
      <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[86vh] overflow-hidden bg-forest">
        <motion.div style={{ y }} className="absolute -inset-[10%]">
          <ProductArt art={{ ...lulur.art, bg: '#C9B48E' }} title={lulur.name} className="h-full w-full" />
        </motion.div>
        <div className="absolute right-5 bottom-5 w-[34%] aspect-[4/5] overflow-hidden shadow-2xl">
          <ProductArt art={sabun.altArt} title={sabun.name} plinth={false} className="h-full w-full" />
        </div>
      </div>
      <div className="flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-24">
        <Reveal><Eyebrow className="!text-ivory/75">Edisi Terbatas · Ritual Mandi</Eyebrow></Reveal>
        <Reveal delay={0.1}><h2 className="mt-5 font-serif font-light text-[42px] md:text-[64px] lg:text-[76px] leading-[0.98]">Lulur keraton, <em>dibaca ulang.</em></h2></Reveal>
        <Reveal delay={0.2}><p className="mt-6 max-w-md text-[15px] leading-relaxed text-ivory/85">
          Resep turun-temurun dari dapur Solo — kunyit, temu giring, dan beras tumbuk — kami racik ulang dengan tekstur yang lebih halus untuk kulit modern.
          Pasangkan dengan sabun kopi & arang untuk ritual mandi Minggu pagi.
        </p></Reveal>
        <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
          <Link to={`/product/${lulur.slug}`} className="bg-ivory text-charcoal px-7 py-3.5 text-[12px] uppercase tracking-[0.14em] hover:bg-beige">Temukan Lulur</Link>
          <Link to="/shop?collection=ritual-mandi" className="border border-ivory/40 px-7 py-3.5 text-[12px] uppercase tracking-[0.14em] hover:border-ivory">Ritual Mandi</Link>
        </Reveal>
      </div>
    </section>
  )
}
