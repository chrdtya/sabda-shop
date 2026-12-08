# Sabda Atelier — Premium E-Commerce (Frontend)

Toko online premium bergaya editorial untuk brand perawatan kulit & tubuh (fiktif) **Sabda Atelier**.
Checkout dilakukan via **WhatsApp**: tidak ada payment gateway, dan website tidak pernah menyatakan pembayaran sudah selesai.

**Stack:** React 18, Vite 6, TypeScript, Tailwind CSS 3, Framer Motion, Lucide React, React Router 6, dan Zustand (keranjang dan wishlist disimpan di localStorage).

## Menjalankan
```bash
npm install
cp .env.example .env      # isi nomor WhatsApp admin
npm run dev               # http://localhost:5173
npm run build && npm run preview
```

## Nomor WhatsApp
Atur di `.env` atau di Environment Variables Vercel:
```
VITE_WHATSAPP_NUMBER=6281234567890
```
- Format: Indonesia, tanpa `+` dan tanpa spasi. Nomor berawalan `08…` otomatis dinormalisasi menjadi `628…`.
- Jika variabel ini tidak diisi, dipakai nomor contoh `6281234567890`. **Wajib diganti sebelum live.**
- Karena variabel Vite dibaca saat build, lakukan redeploy setelah mengubahnya.
- Konfigurasi terpusat ada di `src/config/store.ts`. Format pesan ada di `src/utils/whatsapp.ts`.

## Deploy ke Vercel
Pilih framework preset **Vite**. Build command: `npm run build`. Output directory: `dist`.
File `vercel.json` sudah berisi rewrite SPA, jadi URL seperti `/product/...` tetap bisa dibuka langsung.

## Halaman
- `/`: Home (hero parallax, koleksi, best sellers, banner editorial, new arrivals, cerita brand, keunggulan, newsletter)
- `/shop`: pencarian, filter kategori, urutkan (unggulan, terbaru, harga). Mendukung query `?q=`, `?category=`, `?collection=`, `?sort=`.
- `/product/:slug`: galeri, varian, jumlah, Tambah ke Keranjang, Buy Now, produk terkait
- `/collections`, `/about`, `/account` (wishlist), dan halaman 404

## Struktur
```
src/
  components/layout/   Navbar, Footer, AnnouncementBar
  components/home/     Hero, Collections, BestSellers, EditorialBanner, NewArrivals, BrandStory, Advantages, Newsletter
  components/product/  ProductCard, ProductGrid, ProductGallery, ProductFilters
  components/cart/     CartDrawer, CartItem
  components/checkout/ WhatsAppCheckout
  components/ui/       ProductArt (ilustrasi produk SVG), Reveal, Toast, Seo
  pages/               Home, Shop, ProductDetail, CollectionsPage, About, Account, NotFound
  store/cartStore.ts   data/products.ts, data/collections.ts
  config/store.ts      utils/whatsapp.ts, utils/currency.ts
```

## Catatan penting
- **Gambar produk saat ini berupa ilustrasi SVG** (`components/ui/ProductArt.tsx`), bukan foto. Lingkungan build tidak bisa mengunduh foto, sehingga tidak ada foto stok yang disertakan.
  Untuk memakai foto asli, simpan file di `public/images/`, lalu ganti pemanggilan `<ProductArt …/>` dengan `<img src=… />` di ProductCard, ProductGallery, dan CartItem (data ada di `src/data/products.ts`).
- Seluruh produk, harga, dan cerita brand adalah **data contoh**.
- Form newsletter hanya memvalidasi dan menampilkan pesan terima kasih. Belum terhubung ke layanan email.
- Font memakai system stack (Georgia/Palatino untuk serif, Helvetica untuk sans), sehingga build tidak bergantung pada Google Fonts.
