import { Search } from 'lucide-react'
import type { Category } from '../../data/products'

export type SortKey = 'featured' | 'newest' | 'price-asc' | 'price-desc'
export default function ProductFilters({ categories, active, onCategory, q, onQ, sort, onSort, counts }: {
  categories: Category[]; active: Category | 'Semua'; onCategory: (c: Category | 'Semua') => void
  q: string; onQ: (v: string) => void; sort: SortKey; onSort: (s: SortKey) => void; counts: Record<string, number>
}) {
  return (
    <div className="border-y border-line py-4 md:py-5 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
      <div className="flex gap-5 md:gap-7 overflow-x-auto no-scrollbar -mx-5 px-5 lg:mx-0 lg:px-0" role="group" aria-label="Filter kategori">
        {(['Semua', ...categories] as const).map((c) => (
          <button key={c} onClick={() => onCategory(c)} aria-pressed={active === c}
            className={`shrink-0 text-[12px] uppercase tracking-[0.14em] pb-1 border-b transition-colors ${active === c ? 'border-charcoal text-charcoal' : 'border-transparent text-muted hover:text-charcoal'}`}>
            {c} <sup className="text-[9px] text-muted">{counts[c] ?? 0}</sup>
          </button>
        ))}
      </div>
      <div className="flex gap-3 lg:ml-auto">
        <label className="flex items-center gap-2 border-b border-line focus-within:border-charcoal flex-1 lg:w-64 min-w-0">
          <Search size={15} strokeWidth={1.4} className="text-muted" />
          <span className="sr-only">Cari produk</span>
          <input value={q} onChange={(e) => onQ(e.target.value)} placeholder="Cari produk" className="w-full min-w-0 bg-transparent py-2 text-[14px] outline-none placeholder:text-muted" />
        </label>
        <label className="shrink-0">
          <span className="sr-only">Urutkan</span>
          <select value={sort} onChange={(e) => onSort(e.target.value as SortKey)} className="bg-transparent border-b border-line py-2 text-[13px] outline-none cursor-pointer">
            <option value="featured">Unggulan</option>
            <option value="newest">Terbaru</option>
            <option value="price-asc">Harga: Rendah–Tinggi</option>
            <option value="price-desc">Harga: Tinggi–Rendah</option>
          </select>
        </label>
      </div>
    </div>
  )
}
