const rawNumber = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) ?? ''

/** Normalisasi nomor ke format internasional Indonesia tanpa + / spasi (08xx → 628xx). */
export function normalizeWhatsAppNumber(input: string): string {
  let digits = input.replace(/\D/g, '')
  if (digits.startsWith('0')) digits = '62' + digits.slice(1)
  return digits
}

export const storeConfig = {
  name: 'Sabda Atelier',
  tagline: 'Ritual kulit dari botani Nusantara',
  whatsappNumber: normalizeWhatsAppNumber(rawNumber) || '6281234567890',
  isWhatsAppConfigured: normalizeWhatsAppNumber(rawNumber).length >= 10,
  freeShippingThreshold: 750000,
  email: 'halo@sabda-atelier.id',
  city: 'Yogyakarta, Indonesia',
  instagram: 'https://www.instagram.com/',
}
