import { storeConfig } from '../config/store'
import type { CartLine } from '../store/cartStore'
import { formatRupiah } from './currency'

export interface CheckoutDetails { name: string; phone: string; address: string; notes?: string }

export function buildOrderMessage(d: CheckoutDetails, lines: CartLine[]): string {
  const subtotal = lines.reduce((s, l) => s + l.price * l.quantity, 0)
  const items = lines
    .map((l, i) => `${i + 1}. ${l.name}\n   Varian: ${l.variant}\n   Qty: ${l.quantity}\n   Harga: ${formatRupiah(l.price * l.quantity)}`)
    .join('\n\n')
  return [
    'Halo Admin, saya ingin melakukan pemesanan:',
    '',
    `Nama: ${d.name.trim()}`,
    `No. HP: ${d.phone.trim()}`,
    `Alamat: ${d.address.trim()}`,
    '',
    'Pesanan:',
    items,
    '',
    `Subtotal: ${formatRupiah(subtotal)}`,
    'Ongkir: Konfirmasi Admin',
    `Total: ${formatRupiah(subtotal)} (belum termasuk ongkir)`,
    '',
    `Catatan: ${d.notes?.trim() || '-'}`,
    '',
    'Terima kasih!',
  ].join('\n')
}

export function buildWhatsAppUrl(message: string, number = storeConfig.whatsappNumber): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
