import { motion } from 'framer-motion'
import { Gem, Leaf, MessageCircle, ShieldCheck } from 'lucide-react'
import { item, stagger } from '../ui/Reveal'

const list = [
  { icon: Leaf, t: 'Curated', d: 'Setiap bahan dipilih langsung dari mitra petani yang kami kunjungi sendiri.' },
  { icon: Gem, t: 'Premium Quality', d: 'Diracik dalam batch kecil dan diuji stabilitasnya sebelum sampai ke tangan Anda.' },
  { icon: ShieldCheck, t: 'Secure Ordering', d: 'Tanpa input kartu di website. Pembayaran dikonfirmasi langsung oleh admin.' },
  { icon: MessageCircle, t: 'Personal Assistance', d: 'Konsultasi ritual dan jenis kulit via WhatsApp, dijawab oleh tim kami.' },
]
export default function Advantages() {
  return (
    <section className="border-y border-line">
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
        className="mx-auto max-w-[1440px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {list.map(({ icon: Icon, t, d }, i) => (
          <motion.div key={t} variants={item} className={`px-5 md:px-10 py-10 md:py-14 border-line ${i > 0 ? 'border-t sm:border-t-0' : ''} ${i % 2 === 1 ? 'sm:border-l' : ''} ${i >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
            <Icon size={22} strokeWidth={1.2} className="text-accent" />
            <h3 className="mt-6 font-serif text-[24px]">{t}</h3>
            <p className="mt-2 text-[14px] text-muted leading-relaxed">{d}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
