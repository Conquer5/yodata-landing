# YOData

Landing page jasa data untuk individu, peneliti, mahasiswa, UMKM, dan tim kecil di Indonesia. Dibangun dengan Next.js 16.2.2 App Router, React 19, Tailwind CSS 4, dan CSS responsif. Versi framework tetap mengikuti proyek awal.

## Menjalankan

```bash
npm ci
npm run dev
```

Buka http://localhost:3000. Untuk produksi:

```bash
npm run lint
npm run build
npm start
```

Proyek menggunakan JavaScript; belum tersedia skrip typecheck atau suite unit test. Turbopack memerlukan izin menjalankan proses dan membuka port lokal. Font disimpan lokal sehingga build tidak membutuhkan akses Google Fonts.

## Sumber yang dapat diedit

- `src/app/page.js`: susunan landing page, paket harga, dan studi kasus demo.
- `src/lib/site.js`: nomor WhatsApp, pesan kontekstual, navigasi, layanan, dan FAQ.
- `src/components/SiteHeader.js`: navigasi desktop dan menu mobile; Escape menutup menu dan mengembalikan fokus.
- `src/components/DemoVisuals.js`: visual dashboard, cleaning, dan alur data dengan angka sintetis.
- `src/app/globals.css`: warna, tipografi, layout responsif, fokus keyboard, dan reduced motion.
- `src/app/layout.js`: metadata Indonesia dan pemuatan font lokal.
- `src/app/fonts/`: subset Latin font variabel Inter dan Outfit, beserta lisensi OFL. Sumber: https://github.com/google/fonts/tree/main/ofl/inter dan https://github.com/google/fonts/tree/main/ofl/outfit. Font disubset menjadi WOFF2 untuk Latin dan tanda baca.
- `public/demos/`: CSV sintetis yang dapat diunduh dari detail studi kasus.
- `public/logo.png`: identitas YOData yang sudah ada, ditampilkan dengan `next/image`.

## Isi dan pricing

Urutan halaman: navigasi → hero → masalah → empat layanan → harga/penawaran Basic → portfolio → cara kerja → alasan memilih YOData → segmen pelanggan dan dukungan riset → tentang → FAQ → CTA WhatsApp.

- Basic mulai **Rp75.000**: format, duplikat, nilai kosong, konsistensi dasar, dan file hasil cleaning. Tidak termasuk analisis statistik, dashboard, atau automation.
- Standard mulai **Rp150.000**: cleaning, analisis deskriptif, visualisasi sederhana, dan interpretasi dasar.
- Custom mulai **Rp300.000**: scope khusus untuk dashboard, analisis lanjutan, automation, atau scraping. Bukan bundel seluruh layanan.

Harga akhir mengikuti ukuran data, kompleksitas, tools, dan output. Kelayakan scraping mengikuti izin akses, robots, ketentuan situs, dan batasan teknis. CTA tetap menuju nomor WhatsApp asli: **6285189345001**.

Klaim jumlah proyek, persentase keberhasilan/validitas data, dukungan sepanjang waktu, afiliasi universitas, tenggat universal, garansi hasil, dan revisi tanpa batas telah dihapus. Layanan riset berfokus pada dukungan analisis dan pemahaman, dengan tanggung jawab akademik tetap pada peneliti.

## Transparansi demo

Semua kartu berlabel **Demo Case Study**; tidak ada klaim proyek klien atau dampak bisnis nyata.

- `penjualan.csv`: enam bulan sintetis; total Rp120 juta, rata-rata Rp20 juta, tertinggi Juni Rp30 juta. Dashboard menampilkan angka ini, bukan metrik YOData.
- `cleaning-sebelum.csv` dan `cleaning-sesudah.csv`: penyeragaman format, penggabungan duplikat dengan asumsi satu baris per produk, dan penandaan kategori kosong. Nilai yang hilang tidak dikarang.
- `rekap-penjualan.csv`: contoh output ringkasan dari data penjualan tersebut. Diagram reporting adalah simulasi alur, bukan layanan otomatis yang berjalan di website.
- `katalog.csv`: contoh keluaran dari katalog produk sintetis yang dijelaskan dalam detail kartu. Tidak melakukan scraping situs eksternal.

Saat menambahkan proyek nyata, gunakan izin pemilik data dan hapus informasi sensitif. Label demo dipertahankan sampai ada bukti proyek nyata. Jangan memasukkan klaim, testimoni, sertifikasi, atau angka dampak tanpa sumber yang dapat diverifikasi.

## Pemeriksaan manual

Uji lebar 360, 390, 768, dan 1440 piksel. Pastikan tidak ada horizontal overflow; menu mobile bisa dibuka, dipakai, dan ditutup dengan Escape; FAQ dan detail demo dapat dioperasikan dengan keyboard; CSV dapat diunduh; semua anchor navigasi valid; dan CTA WhatsApp tetap menggunakan nomor serta pesan yang benar. Periksa kontras, fokus keyboard, reduced motion, metadata tunggal, dan error konsol.

## Lanjutan

Portofolio dapat dikembangkan menjadi proyek demonstrasi lengkap atau studi kasus klien yang telah mendapat izin. Situs saat ini tidak memiliki backend, formulir unggah, pembayaran, autentikasi, atau analitik pengunjung.

## Hasil QA — 19 September 2026

- `npm run lint`: lulus.
- `npm run build`: lulus; halaman `/` diprerender statis.
- Build awal gagal mengunduh Google Fonts; diperbaiki dengan font lokal. Batasan port/proses sandbox untuk Turbopack diatasi dengan menjalankan build dalam lingkungan yang mengizinkannya, tanpa mengganti framework.
- Pemeriksaan Chrome pada build produksi: lebar 360, 390, 768, dan 1440 px lulus tanpa horizontal overflow.
- Menu mobile, tautan bagian, Escape/fokus menu, 8 FAQ, 4 detail demo, 5 unduhan CSV, pesan WhatsApp, dan reduced motion diperiksa.
- Satu H1, satu meta description, tidak ada target anchor hilang, dan semua CTA WhatsApp memakai nomor asli.
- axe-core dengan aturan WCAG 2 A/AA dan WCAG 2.1 AA: tidak ada pelanggaran yang terdeteksi pada keempat ukuran setelah perbaikan kontras. Ini pemeriksaan otomatis, bukan sertifikasi aksesibilitas.
- Tidak ada error konsol/page error pada pengujian browser terakhir.
- Label grafik demo tidak terpotong setelah tinggi preview mengikuti isi.
- Perhitungan CSV demo (total/rata-rata/maksimum) dan pemeliharaan kategori kosong tervalidasi.
- Tidak ada skrip typecheck terpisah atau suite unit test bawaan yang dapat dijalankan.
