const fmt = new Intl.NumberFormat('id-ID')
export const formatRupiah = (n: number) => `Rp${fmt.format(Math.round(n))}`
