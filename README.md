# Sinom Coffee & Space

Website resmi Sinom Coffee & Space, dibangun dengan performa tinggi menggunakan Next.js 14 (App Router), Tailwind CSS, dan animasi Framer Motion. Desain berfokus pada mobile-first experience, estetika modern, dan kecepatan memuat halaman.

## Teknologi Utama
- **Framework:** Next.js 14 (React 18)
- **Styling:** Tailwind CSS
- **Animasi:** Framer Motion
- **Ikon:** Lucide React
- **Bahasa:** TypeScript

## Cara Instalasi & Menjalankan (Development)

1. **Pastikan Node.js terinstall (minimal v18.17.0)**
2. **Install Dependencies**
   ```bash
   npm install
   ```
3. **Jalankan Server Development**
   ```bash
   npm run dev
   ```
4. Buka browser dan arahkan ke [http://localhost:3000](http://localhost:3000).

## Cara Build & Deploy (Production)

1. **Jalankan Build Production**
   ```bash
   npm run build
   ```
   Perintah ini akan melakukan kompilasi dan _prerendering_ untuk memaksimalkan skor SEO serta mempercepat waktu _load_.

2. **Jalankan Server Production (secara lokal)**
   ```bash
   npm run start
   ```

## Deployment Platform (Rekomendasi)
Aplikasi ini sudah siap (_production-ready_) dan paling optimal dideploy melalui **Vercel**. Anda hanya perlu menghubungkan repositori Github Anda ke Vercel tanpa perlu setup tambahan.

## Catatan Performa
- Gambar dikonversi ke format **WebP** dan disajikan melalui konfigurasi `next/image` teroptimasi (`sizes` props & lazy-loading).
- Transisi halaman dan tata letak tidak akan memicu horisontal scroll di *mobile view*.
