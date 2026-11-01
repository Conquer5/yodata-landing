# YOData

Landing promosi jasa data di Indonesia. Next.js 16.2.2, React 19, font lokal,
CSS responsif, tanpa backend atau dependensi animasi tambahan.

## Menjalankan

```bash
npm ci
npm run dev
```

Produksi dan pemeriksaan:

```bash
npm run lint
node scripts/check-content.mjs
npm run build
npm start
node scripts/check-ui.mjs
```

Jika Turbopack tidak dapat berjalan dalam sandbox, gunakan
`npm run build -- --webpack`. Untuk port preview berbeda:
`YODATA_URL=http://127.0.0.1:3012 node scripts/check-ui.mjs`.
Browser QA membutuhkan Chrome lokal, Node 24/WebSocket, dan izin membuka port.
Hasil pemeriksaan serta screenshot disimpan ke `/tmp/yodata-qa/`.
Tidak ada skrip typecheck terpisah; Next melakukan pemeriksaan saat build.

## Sumber

- `src/app/page.js`: hero, eksplorasi, enam layanan/harga, cara kerja, FAQ, kontak.
- `src/components/ScrollStory.js`: empat bab dan koreografi berbasis posisi scroll.
- `src/components/DemoVisuals.js`: diagram dan dashboard ilustratif.
- `src/components/SiteHeader.js`: menu mobile dengan Escape dan pengembalian fokus.
- `src/components/ThemeToggle.js`: pilihan terang/gelap yang disimpan di browser.
- `src/lib/site.js`: layanan, harga, FAQ, navigasi, dan pesan WhatsApp.
- `src/app/globals.css`: tema charcoal/terang, aksen hijau, sliding scroll, layout dan reduced motion.
- `src/app/layout.js`: font lokal Outfit/Inter dan metadata bahasa Indonesia.
- `public/logo.png`: logo asli; `public/demos/`: lima CSV sintetis yang dapat diunduh.

## Layanan dan biaya

Cleaning dasar mulai Rp75.000. Statistik deskriptif sederhana, dashboard
sederhana, dan scraping sederhana mulai Rp150.000. Model dan automasi
menggunakan estimasi setelah scope ditinjau. Tidak ada paket universal yang
menyamakan biaya cleaning dengan deep learning atau transformer.

Statistik mencakup SPSS/R/Python, pemilihan metode, asumsi, dan interpretasi.
Model mencakup tabular, citra, NLP, supervised/unsupervised, deep learning,
transformer, dan embedding sesuai kebutuhan. AI Agent belum dipromosikan.
Harga akhir mengikuti dataset, metode, output, tools, dan kompleksitas.

## Gerak dan kejujuran visual

Desktop yang cukup tinggi memakai satu workspace sticky dengan empat adegan:
dashboard, statistik, model, dan automasi. ViewTimeline native mengendalikan
opacity serta transform secara kontinu. Browser tanpa ViewTimeline memakai
WAAPI yang waktunya diperbarui melalui requestAnimationFrame saat scroll,
bukan pemicu reveal atau scroll hijacking.

Mobile/tablet, layar pendek, pembesaran teks, reduced motion, dan tanpa
JavaScript mempertahankan empat figur inline. Pada perangkat yang mendukung,
figur mobile memakai animasi CSS berbasis view timeline. Reduced motion
menonaktifkan animasi dan smooth scrolling.

Judul, bab cerita, layanan, proses, FAQ, dan penutup juga memakai sliding
berbasis CSS view timeline yang mengikuti scroll maju atau mundur. Tidak ada
fade yang menyembunyikan teks. Browser tanpa dukungan tetap menampilkan isi.

Tombol matahari/bulan di header memilih mode terang atau gelap. Pilihan
tersimpan di localStorage; kunjungan awal mengikuti preferensi perangkat.
Script kecil di head menerapkan tema sebelum body dirender. Tombol tetap
bekerja bila browser memblokir penyimpanan. PNG logo asli sudah transparan;
kotak latar CSS dihapus, dengan siluet putih di gelap dan warna asli di terang.

Visual adalah ilustrasi layanan, bukan hasil proyek klien, uji SPSS langsung,
atau inferensi model. Dashboard menggunakan `penjualan.csv`: 12, 18, 15, 24,
21, 30 juta rupiah; total Rp120 juta. Visual statistik tidak mengklaim p-value,
dan diagram model tidak mengklaim akurasi. CSV cleaning tetap menandai kategori
yang kosong. Scraping demo tidak mengakses situs pihak ketiga.

Kontak tetap WhatsApp 6285189345001, Instagram yodata.id, TikTok @yodata.id.
Konsultasi awal menyarankan sampel yang disamarkan. Tidak ada upload, pembayaran,
autentikasi, analitik baru, testimoni, atau angka dampak yang dikarang.

Arahan visual dan alasan keputusan: [DESIGN.md](DESIGN.md).
Bukti verifikasi dan Delivery Gate: [docs/QA.md](docs/QA.md).
