import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, products, type Category } from '../data/products'
import { collections } from '../data/collections'
import ProductFilters, { type SortKey } from '../components/product/ProductFilters'
import ProductGrid from '../components/product/ProductGrid'
import { Eyebrow } from '../components/ui/Reveal'
import Seo from '../components/ui/Seo'

export default function Shop() {
  const [sp, setSp] = useSearchParams()
  const q = sp.get('q') ?? ''
  const cat = (categories.includes(sp.get('category') as Category) ? sp.get('category') : 'Semua') as Category | 'Semua'
  const sort = (['featured', 'newest', 'price-asc', 'price-desc'].includes(sp.get('sort') ?? '') ? sp.get('sort') : 'featured') as SortKey
  const coll = collections.find((c) => c.id === sp.get('collection'))

  const update = (k: string, v: string | null) => {
    const n = new URLSearchParams(sp)
    if (!v) n.delete(k); else n.set(k, v)
    setSp(n, { replace: true })
  }

  const base = useMemo(() => {
    const term = q.trim().toLowerCase()
    return products.filter((p) => (!coll || p.collection === coll.id) &&
      (!term || [p.name, p.category, p.short, ...p.ingredients].join(' ').toLowerCase().includes(term)))
  }, [q, coll])

  const counts = useMemo(() => {
    const c: Record<string, number> = { Semua: base.length }
    categories.forEach((k) => { c[k] = base.filter((p) => p.category === k).length })
    return c
  }, [base])

  const list = useMemo(() => {
    const l = base.filter((p) => cat === 'Semua' || p.category === cat)
    if (sort === 'newest') l.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    if (sort === 'price-asc') l.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') l.sort((a, b) => b.price - a.price)
    return l
  }, [base, cat, sort])

  return (
    <div className="mx-auto max-w-[1440px] px-5 md:px-10 pt-12 md:pt-20 pb-24 md:pb-32">
      <Seo title={coll ? coll.name : 'Shop'} description="Belanja seluruh koleksi perawatan wajah, tubuh, rambut, dan rumah Sabda Atelier." />
      <div className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <Eyebrow>{coll ? 'Koleksi' : 'Shop'}</Eyebrow>
          <h1 className="mt-3 font-serif font-light text-[48px] md:text-[88px] leading-[0.95]">{coll ? coll.name : 'Seluruh Produk'}</h1>
        </div>
        <p className="max-w-sm text-[14px] text-muted leading-relaxed">{coll ? coll.blurb : 'Dua belas formula esensial — dari pembersih pagi hingga lilin untuk sore yang tenang.'}</p>
      </div>
      {coll && (
        <button onClick={() => update('collection', null)} className="mb-4 text-[12px] text-muted underline underline-offset-4 hover:text-charcoal">
          Hapus filter koleksi “{coll.name}”
        </button>
      )}
      <ProductFilters categories={categories} active={cat} onCategory={(c) => update('category', c === 'Semua' ? null : c)}
        q={q} onQ={(v) => update('q', v || null)} sort={sort} onSort={(s) => update('sort', s === 'featured' ? null : s)} counts={counts} />
      <p className="mt-5 mb-8 text-[12px] text-muted" aria-live="polite">{list.length} produk{q && <> untuk “{q}”</>}</p>
      {list.length ? <ProductGrid key={`${cat}-${sort}-${q}-${coll?.id}`} products={list} /> : (
        <div className="py-24 text-center">
          <p className="font-serif text-[32px]">Tidak ada produk yang cocok.</p>
          <p className="mt-2 text-[14px] text-muted">Coba kata kunci lain atau hapus filter.</p>
          <button onClick={() => setSp(new URLSearchParams(), { replace: true })} className="mt-8 border border-charcoal px-7 py-3 text-[12px] uppercase tracking-[0.14em] hover:bg-charcoal hover:text-ivory">Reset filter</button>
        </div>
      )}
    </div>
  )
}
