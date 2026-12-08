import { useState } from 'react'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import { storeConfig } from '../../config/store'
import { cartSubtotal, useCart } from '../../store/cartStore'
import { formatRupiah } from '../../utils/currency'
import { buildOrderMessage, buildWhatsAppUrl, type CheckoutDetails } from '../../utils/whatsapp'

type Errors = Partial<Record<keyof CheckoutDetails, string>>

export function validate(d: CheckoutDetails): Errors {
  const e: Errors = {}
  if (d.name.trim().length < 2) e.name = 'Mohon isi nama lengkap.'
  const digits = d.phone.replace(/\D/g, '')
  if (!digits) e.phone = 'Mohon isi nomor WhatsApp.'
  else if (!/^(0|62)8\d{7,12}$/.test(digits)) e.phone = 'Format nomor tidak valid. Contoh: 081234567890.'
  if (d.address.trim().length < 10) e.address = 'Mohon isi alamat pengiriman lengkap (jalan, kota, kode pos).'
  return e
}

export default function WhatsAppCheckout({ onBack }: { onBack: () => void }) {
  const lines = useCart((s) => s.lines)
  const [d, setD] = useState<CheckoutDetails>({ name: '', phone: '', address: '', notes: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const subtotal = cartSubtotal(lines)

  const field = (k: keyof CheckoutDetails) => ({
    id: `co-${k}`, value: d[k] ?? '', 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `co-${k}-err` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setD((x) => ({ ...x, [k]: e.target.value }))
      if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
    },
  })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(d)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`co-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    const url = buildWhatsAppUrl(buildOrderMessage(d, lines))
    // Catatan: dengan fitur 'noopener', window.open selalu mengembalikan null,
    // jadi opener diputus manual agar deteksi popup-blocker tetap akurat.
    const w = window.open(url, '_blank')
    if (w) w.opener = null
    else window.location.href = url
    setSent(true)
  }

  const input = 'w-full bg-transparent border-b border-line focus:border-charcoal py-2.5 text-[15px] outline-none transition-colors aria-[invalid=true]:border-red-700'
  const err = (k: keyof CheckoutDetails) => errors[k] && <p id={`co-${k}-err`} className="mt-1.5 text-[12px] text-red-800">{errors[k]}</p>

  if (sent) {
    return (
      <div className="flex-1 overflow-y-auto px-6 py-10">
        <p className="text-[11px] uppercase tracking-label text-muted">Pesanan dikirim ke WhatsApp</p>
        <h3 className="mt-3 font-serif text-[30px] leading-tight">Satu langkah lagi.</h3>
        <p className="mt-4 text-[14px] text-charcoal/80 leading-relaxed">
          Pesan pesanan Anda sudah kami siapkan di WhatsApp. Pastikan Anda menekan <strong>Kirim</strong> di WhatsApp. Pesanan <strong>belum dibayar</strong> —
          admin akan membalas dengan konfirmasi stok, ongkos kirim, dan instruksi pembayaran.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <a href={buildWhatsAppUrl(buildOrderMessage(d, lines))} target="_blank" rel="noopener noreferrer"
            className="text-center border border-charcoal py-3.5 text-[12px] uppercase tracking-[0.14em] hover:bg-charcoal hover:text-ivory transition-colors">Buka WhatsApp lagi</a>
          <button onClick={() => { useCart.getState().clear(); useCart.getState().close() }}
            className="text-center bg-charcoal text-ivory py-3.5 text-[12px] uppercase tracking-[0.14em] hover:bg-black">Selesai & kosongkan keranjang</button>
          <button onClick={() => setSent(false)} className="text-[12px] text-muted underline underline-offset-4 mt-1">Ubah data pemesan</button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="flex-1 flex flex-col min-h-0">
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <button type="button" onClick={onBack} className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-muted hover:text-charcoal">
          <ArrowLeft size={14} /> Kembali ke keranjang
        </button>
        <h3 className="mt-6 font-serif text-[28px] leading-tight">Data pemesan</h3>
        <p className="mt-2 text-[13px] text-muted leading-relaxed">Pesanan akan dikirim sebagai pesan WhatsApp ke admin kami. Tidak ada pembayaran di website ini.</p>
        <div className="mt-6 space-y-6">
          <div><label htmlFor="co-name" className="text-[11px] uppercase tracking-label text-muted">Nama lengkap *</label>
            <input {...field('name')} autoComplete="name" className={input} />{err('name')}</div>
          <div><label htmlFor="co-phone" className="text-[11px] uppercase tracking-label text-muted">No. WhatsApp *</label>
            <input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="081234567890" className={input} />{err('phone')}</div>
          <div><label htmlFor="co-address" className="text-[11px] uppercase tracking-label text-muted">Alamat pengiriman *</label>
            <textarea {...field('address')} rows={3} autoComplete="street-address" className={`${input} resize-none`} />{err('address')}</div>
          <div><label htmlFor="co-notes" className="text-[11px] uppercase tracking-label text-muted">Catatan (opsional)</label>
            <textarea {...field('notes')} rows={2} placeholder="Mis. bungkus sebagai hadiah" className={`${input} resize-none`} /></div>
        </div>
      </div>
      <div className="border-t border-line px-6 py-5 bg-ivory">
        <div className="flex justify-between text-[14px]"><span>Subtotal</span><span className="tabular-nums">{formatRupiah(subtotal)}</span></div>
        <div className="flex justify-between text-[13px] text-muted mt-1"><span>Ongkir</span><span>Konfirmasi admin</span></div>
        <button type="submit" className="mt-4 w-full bg-charcoal text-ivory py-4 text-[12px] uppercase tracking-[0.14em] flex items-center justify-center gap-2 hover:bg-black transition-colors">
          <MessageCircle size={16} strokeWidth={1.5} /> Kirim pesanan via WhatsApp
        </button>
        <p className="mt-3 text-[11px] text-muted leading-relaxed text-center">
          Konfirmasi pesanan dan instruksi pembayaran akan dikirim admin melalui WhatsApp.
          {!storeConfig.isWhatsAppConfigured && import.meta.env.DEV && <span className="block text-red-800 mt-1">Dev: VITE_WHATSAPP_NUMBER belum diatur, memakai nomor contoh.</span>}
        </p>
      </div>
    </form>
  )
}
