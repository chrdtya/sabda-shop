import { Link } from 'react-router-dom'
import { storeConfig } from '../../config/store'

export default function Footer() {
  const cols = [
    { title: 'Belanja', links: [['Semua Produk', '/shop'], ['Wajah', '/shop?category=Wajah'], ['Tubuh', '/shop?category=Tubuh'], ['Rambut', '/shop?category=Rambut'], ['Rumah', '/shop?category=Rumah']] },
    { title: 'Atelier', links: [['Tentang Kami', '/about'], ['Koleksi', '/collections'], ['Akun & Wishlist', '/account']] },
  ]
  return (
    <footer className="bg-charcoal text-ivory/80">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 pt-16 md:pt-24 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-ivory text-[40px] md:text-[56px] tracking-[0.2em] leading-none">SABDA</p>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-ivory/75">
              Perawatan kulit dan tubuh yang diracik dalam batch kecil di {storeConfig.city.split(',')[0]}, dari botani yang tumbuh di tanah Nusantara.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <p className="text-[11px] uppercase tracking-label text-ivory/65 mb-5">{c.title}</p>
              <ul className="space-y-3 text-[14px]">
                {c.links.map(([l, h]) => <li key={h}><Link to={h} className="hover:text-ivory transition-colors">{l}</Link></li>)}
              </ul>
            </div>
          ))}
          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-label text-ivory/65 mb-5">Kontak</p>
            <ul className="space-y-3 text-[14px]">
              <li><a className="hover:text-ivory" href={`https://wa.me/${storeConfig.whatsappNumber}`} target="_blank" rel="noopener noreferrer">WhatsApp Admin</a></li>
              <li><a className="hover:text-ivory" href={`mailto:${storeConfig.email}`}>{storeConfig.email}</a></li>
              <li><a className="hover:text-ivory" href={storeConfig.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li className="text-ivory/70">{storeConfig.city}</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-6 border-t border-ivory/10 flex flex-col md:flex-row gap-3 justify-between text-[12px] text-ivory/65">
          <p>© {new Date().getFullYear()} Sabda Atelier. Seluruh hak cipta dilindungi.</p>
          <p>Pembayaran & ongkir dikonfirmasi langsung oleh admin via WhatsApp.</p>
        </div>
      </div>
    </footer>
  )
}
