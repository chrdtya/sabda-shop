import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-32 text-center">
      <Seo title="Halaman tidak ditemukan" />
      <p className="text-[11px] uppercase tracking-label text-muted">404</p>
      <h1 className="mt-4 font-serif font-light text-[44px] md:text-[72px]">Halaman tidak ditemukan.</h1>
      <p className="mt-3 text-muted">Tautan mungkin sudah berubah atau produk tidak lagi tersedia.</p>
      <Link to="/shop" className="inline-block mt-10 bg-charcoal text-ivory px-8 py-3.5 text-[12px] uppercase tracking-[0.14em]">Kembali Belanja</Link>
    </div>
  )
}
