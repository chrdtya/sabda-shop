import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yImg = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative h-[calc(100svh-104px)] md:h-[calc(100svh-110px)] min-h-[620px] overflow-hidden bg-[#1E2420] text-[#F6F3EC]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(169,180,154,.28),transparent_55%)]" />

      {/* arched photo */}
      <motion.div style={{ y: yImg }} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease }}
        className="absolute right-[5%] md:right-[8%] bottom-0 w-[90%] md:w-[38%] h-[40%] md:h-[86%] rounded-t-full overflow-hidden">
        <img src="/images/serum.jpg" alt="Serum dalam botol kaca amber" className="h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E2420]/50 via-transparent to-transparent" />
      </motion.div>

      {/* small floating detail photo */}
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.3, delay: 0.7, ease }}
        className="hidden md:block absolute right-[40%] bottom-[10%] w-[13%] aspect-[3/4] overflow-hidden shadow-2xl shadow-black/30">
        <img src="/images/kenanga.jpg" alt="Minyak wajah dengan daun eucalyptus" className="h-full w-full object-cover" />
      </motion.div>

      <motion.div style={{ y: yText, opacity: fade }} className="relative z-30 h-full mx-auto max-w-[1440px] px-5 md:px-10 flex flex-col justify-start md:justify-center pt-10 md:pt-0">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }} className="text-[11px] uppercase tracking-label text-[#C9D2BB]">
          Koleksi Musim Hujan · 2026
        </motion.p>
        <h1 className="mt-5 font-serif font-light text-[52px] leading-[0.95] sm:text-[72px] md:text-[104px] lg:text-[124px] tracking-[-0.01em] max-w-[11ch]">
          {['Ritual', 'yang', 'tumbuh', 'dari tanah.'].map((w, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.22em] pb-[0.14em] -mb-[0.14em]">
              <motion.span className="inline-block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.15 + i * 0.09, ease }}>
                {i === 3 ? <em className="italic text-[#E3B48F]">{w}</em> : w}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8, ease }}
          className="mt-7 md:mt-10 flex flex-col gap-6">
          <p className="max-w-sm text-[14px] leading-relaxed text-[#F6F3EC]/80 hidden sm:block">Diracik dalam batch kecil dari kenanga, beras hitam, dan tamanu — botani yang menemani perawatan Nusantara selama berabad-abad.</p>
          <div className="flex gap-3">
            <Link to="/shop" className="bg-[#B4643F] text-white px-7 py-3.5 text-[12px] uppercase tracking-[0.14em] hover:bg-[#9E5434] transition-colors">Belanja Sekarang</Link>
            <Link to="/collections" className="border border-[#F6F3EC]/60 text-[#F6F3EC] px-7 py-3.5 text-[12px] uppercase tracking-[0.14em] hover:bg-[#F6F3EC] hover:text-[#1E2420] transition-colors">Lihat Koleksi</Link>
          </div>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="absolute bottom-5 left-5 md:left-10 z-30 text-[10px] uppercase tracking-label text-[#F6F3EC]/70 hidden md:block">
        Gulir untuk menjelajah
      </motion.div>
    </section>
  )
}
