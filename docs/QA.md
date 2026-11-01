# QA YOData, 1 November 2026

## Hasil verifikasi

- PASS: `npm run lint`, exit 0.
- PASS: `node scripts/check-content.mjs`, exit 0, harga/cakupan/model/navigasi/WhatsApp.
- PASS: `npm run build -- --webpack`, exit 0, halaman diprerender statis.
- PASS: `YODATA_URL=http://127.0.0.1:3012 node scripts/check-ui.mjs`, exit 0.
- PASS: kontras teks DOM pada kedua tema; pemeriksa Anti-slop: muted/surface-raised 7.18:1 gelap dan 5.34:1 terang, aksen/surface terang 6.01:1, CTA hover terang 8.37:1.
- PASS: screenshot hero desktop, scene statistik/model, serta halaman lengkap mobile/tablet diperiksa secara visual.

Build memakai Webpack karena Turbopack sebelumnya tidak selesai di sandbox.
Tidak ada perubahan framework, konfigurasi bundler, atau dependensi.
Browser diuji di Chrome Linux lokal. Safari/Firefox dan perangkat fisik belum diuji.
Halaman belum dipublikasikan. Ini pemeriksaan otomatis dan visual, bukan sertifikasi aksesibilitas.

## Bukti browser

Hasil rinci: `/tmp/yodata-qa/results.json`.
Screenshot: `hero-1440.png`, `story-statistics.png`, `story-model.png`,
`dark-page-1440.png`, `dark-page-360.png`, `dark-page-768.png`,
`light-page-1440.png`, `light-page-360.png`, `light-page-768.png` dalam `/tmp/yodata-qa/`.

- Empat scene tampil tepat saat scroll maju, mundur, dan lompat langsung.
- Transisi memiliki opacity pecahan di antara scene, membuktikan progres kontinu.
- Visual dan caption seluruh panel muat di workspace.
- Native ViewTimeline dan fallback WAAPI diuji secara terpisah dengan menghapus ViewTimeline sebelum reload.
- Kedua tema tanpa overflow pada 320, 360, 390, 600, 768, 1024, 1100, 1280, 1440 px, termasuk saat disclosure dibuka. Kontrol header muat dan tinggi minimal 44px.
- Sliding judul/bagian mengikuti posisi scroll secara kontinu dan kembali bergerak saat digulir balik.
- Pilihan tema tersimpan setelah reload; default mengikuti perangkat bila belum ada pilihan.
- Tombol tema bekerja dengan Enter/Space dan saat localStorage diblokir; reduced motion menonaktifkan sliding.
- Logo PNG asli memiliki alpha minimum 0 dan isOpaque=false; pembungkus CSS transparan, tanpa membuat aset pengganti.
- Nomor langkah tetap pada satu baris.
- Teks 125%/200%, layar pendek 1440×600, dan reduced motion beralih ke empat figur inline.
- Tanpa JavaScript, empat figur dan enam layanan tetap tersedia.
- Satu H1, semua ID unik, semua anchor memiliki tujuan.
- Tidak ada error konsol atau page error.

## Click-through per kontrol

| Kontrol | Aksi dan hasil |
| --- | --- |
| Mode terang | Klik/Enter/Space mengubah terang/gelap dan aria-pressed; pilihan tersimpan saat reload. |
| Data Cleaning | Klik membuka cakupan; Enter menutup. |
| Analisis Statistik | Klik membuka cakupan; Enter menutup. |
| Dashboard & BI | Klik membuka cakupan; Enter menutup. |
| Machine Learning & Deep Learning | Klik membuka cakupan; Enter menutup. |
| Automation | Klik membuka cakupan; Enter menutup. |
| Data Collection & Scraping | Klik membuka cakupan; Enter menutup. |
| FAQ harga | Klik membuka; Space menutup. |
| FAQ SPSS/riset | Klik membuka; Space menutup. |
| FAQ jenis model | Klik membuka; Space menutup. |
| FAQ waktu/kerahasiaan | Klik membuka; Space menutup. |
| FAQ scraping | Klik membuka; Space menutup. |
| Menu mobile | Klik membuka; Escape menutup dan mengembalikan fokus. |
| Tautan menu mobile | Menu ditutup dan anchor dituju; Tab/Shift+Tab mengikuti urutan. |
| Skip link | Menuju #konten. |
| Logo header dan wordmark footer | Menuju #beranda. |
| Eksplorasi dan Lihat kemungkinannya | Menuju #eksplorasi. |
| Layanan & harga dan Lihat harga awal | Menuju #layanan. |
| Cara kerja | Menuju #cara-kerja. |
| FAQ | Menuju #faq. |
| Diskusikan proyek | Membuka tab wa.me/6285189345001. |
| Diskusikan proyekmu | Membuka tab wa.me/6285189345001. |
| Diskusikan cleaning data | Membuka WhatsApp dengan konteks Data Cleaning. |
| Diskusikan analisis statistik | Membuka WhatsApp dengan konteks Analisis Statistik. |
| Rencanakan dashboard | Membuka WhatsApp dengan konteks Dashboard & BI. |
| Diskusikan kebutuhan model | Membuka WhatsApp dengan konteks Machine Learning & Deep Learning. |
| Diskusikan alur kerja | Membuka WhatsApp dengan konteks Automation. |
| Cek kebutuhan scraping | Membuka WhatsApp dengan konteks Data Collection & Scraping. |
| Bahas kebutuhanmu | Membuka WhatsApp dengan pesan konsultasi. |
| Ceritakan kebutuhanmu | Membuka WhatsApp dengan pesan konsultasi. |
| WhatsApp footer | Membuka tab wa.me/6285189345001. |
| Instagram | Membuka tab instagram.com/yodata.id. |
| TikTok | Membuka tab www.tiktok.com/@yodata.id; fokus keyboard terlihat. |
| cleaning-sebelum.csv | HTTP 200, unduhan diaktifkan dan file diterima. |
| cleaning-sesudah.csv | HTTP 200, unduhan diaktifkan dan file diterima. |
| penjualan.csv | HTTP 200, unduhan diaktifkan dan file diterima. |
| rekap-penjualan.csv | HTTP 200, unduhan diaktifkan dan file diterima. |
| katalog.csv | HTTP 200, unduhan diaktifkan dan file diterima. |

Tidak ada pesan WhatsApp yang dikirim. Pengujian sosial memeriksa pembukaan
tujuan tab, bukan memvalidasi isi akun atau ketersediaan layanan pihak ketiga.

## Review dan regresi

Review independen menemukan panel fixed-height memotong caption. Tes geometri
mereproduksi kegagalan, lalu lolos setelah panel memakai grid bertumpuk dengan
tinggi intrinsik. Pembesaran teks juga mereproduksi enhancement yang tidak
beralih; ResizeObserver sekarang mengamati isi copy, bukan kotak luar yang
tingginya tetap. Tes 125%/200% kini lolos. ID SVG duplikat dihilangkan dan
diverifikasi dengan assertion ID unik. Tidak ada temuan penting yang tertinggal.

## Anti-slop Delivery Gate: PASS

Arah dan alasan keputusan ada di `DESIGN.md`. Laporan ini menerapkan gate pada
perubahan saat ini; bukan audit yang memberi izin mengubah bagian lain.

### Hard Gate

- R-02 PASS: pencarian source tidak menemukan karakter em dash pada copy.
- R-03 PASS: sembilan lebar pada kedua tema tanpa overflow, kontrol header minimal 44px, nomor langkah tidak terlipat dan header reflow saat teks diperbesar.
- R-17 PASS: angka dashboard berasal dari CSV sintetis existing; harga berasal dari arahan/paket existing yang diberi scope.
- R-18 PASS: tidak ada testimoni, identitas pelanggan, atau avatar rekaan.
- R-23 PASS: logo existing dipakai; diagram data mengikuti permintaan eksplisit pemilik; susunan mengikuti diskusi.
- R-24 PASS: pemeriksaan semua anchor tidak menemukan target yang hilang.
- R-25 PASS: pemeriksaan warna teks DOM dan pemeriksa kontras Anti-slop lolos AA.
- R-26 PASS: seluruh kontrol tercatat dalam tabel click-through, tanpa tombol kosong.
- R-27 PASS (tidak berlaku untuk fetch): halaman memakai ilustrasi statis dan CSV lokal, tanpa fetch data, upload, atau form sehingga tidak memerlukan state loading/empty/error buatan; fallback gerak diuji.
- R-28 PASS: lima FAQ membahas harga berbasis scope, SPSS/riset, jenis model, waktu/privasi dan kelayakan scraping.
- R-32 PASS: disclosure diuji Enter/Space; menu Escape; Tab/Shift+Tab dan fokus terlihat.
- R-33 PASS: source ditulis langsung; tidak ada script patch UI/CSS yang ditambahkan.
- R-34 PASS: mode terang dan gelap diuji untuk kontras, kontrol, responsivitas, persistensi, preferensi perangkat, dan storage yang diblokir.
- R-35 PASS: production build dijalankan; setiap kontrol diuji; konsol bersih; bukti dicatat di atas.
- R-36 PASS: tidak ada klaim keamanan, akurasi model, dampak bisnis, atau pelanggan yang dikarang.
- R-37 PASS: arahan referensi pemilik dan Design Read dicatat sebelum implementasi.
- R-38 PASS: ilustrasi berlabel, model tidak mengklaim inferensi live, statistik tidak mengklaim hasil SPSS.

### Purpose-Gate

- R-01 PASS: charcoal/putih/hijau mengikuti referensi dan identitas; gradien stroke hero memperlihatkan percabangan data.
- R-04 PASS: ikon terbatas pada WhatsApp, menu/tutup, disclosure, arah scroll, dan tujuan eksternal.
- R-06 PASS: Outfit/Inter lokal dipertahankan, alasan karakter judul dan keterbacaan isi dicatat.
- R-07 PASS: tidak ada background grid atau pola blueprint; garis hero menggambarkan data bercabang.
- R-08 PASS: panah menandai scroll atau sosial eksternal; tidak ditempel di setiap CTA.
- R-09 PASS: tidak ada badge kapsul, status dot dekoratif, atau eyebrow yang mengulang H1.
- R-10 PASS: tidak memakai glassmorphism/backdrop blur.
- R-12 PASS: tidak memakai bayangan yang membuat semua elemen mengambang.
- R-13 PASS: tidak memakai glow bertumpuk.
- R-14 PASS: layanan berupa baris disclosure, bukan kartu fitur seragam; satu workspace menjadi fokus.
- R-19 PASS: scene dan sliding bagian dikendalikan posisi scroll; gerak kembali berjalan saat digulir balik; reduced motion menonaktifkan gerak dan teks tidak disembunyikan.
- R-22 PASS: diagram terkait dashboard, statistik, model, dan workflow, tanpa ilustrasi stok yang tak terkait.

### Liveliness

- PASS: ENERGY 2 / RHYTHM 3 / MOTION 3 dicatat di DESIGN.md sebelum source baru.
- PASS: judul besar tenang, komposisi hero terpusat, cerita asimetris, daftar layanan, proses, dan penutup memiliki ritme berbeda.
- PASS: hero bertumpu pada headline/percabangan; scene bertumpu pada satu diagram; layanan bertumpu pada nama/cakupan.
- PASS: ruang memisahkan bab scroll, mempertemukan harga dengan layanan, dan memberi jeda sebelum kontak.
- PASS: satu aksen hijau menghubungkan identitas, diagram, serta CTA utama.
- PASS: motif data bercabang di hero berlanjut menjadi pilihan pendekatan pada empat scene.
- PASS: Design Read dinyatakan sebelum implementasi di DESIGN.md dan commentary.

### Craftsmanship & Quality Locks

- C-1 / R-31 PASS: alasan warna, tipografi, layout, ruang, disclosure, diagram, dan gerak tercatat per keputusan.
- C-2 PASS: seluruh kontrol bekerja dalam click-through.
- C-3 PASS: bagian manfaat/audiens/tentang yang berulang digabung sesuai tujuan promosi.
- C-4 PASS: responsive, pembesaran teks, reduced motion, no-JS, native dan fallback diuji.
- C-5 PASS: demo sintetis transparan, tanpa hasil/model/testimoni rekaan.
- R-05 PASS: susunan mengikuti kebutuhan promosi, tanpa grid kartu atau tiga kolom harga.
- R-11 PASS: radius kecil untuk tombol, radius sedikit lebih besar untuk bidang visual, tanpa semua elemen berbentuk pil.
- R-15 PASS: CTA menjelaskan diskusi proyek atau layanan yang dituju.
- R-16 PASS: copy menyebut layanan nyata, tanpa buzzword generik.
- R-20 PASS: motif percabangan data, enam layanan, dan diagram pekerjaan memberi identitas YOData.
- R-21 PASS: pilihan terang/gelap mengikuti permintaan lanjutan pemilik, dengan default perangkat dan pilihan tersimpan.
- R-29 PASS: charcoal/putih netral dan satu keluarga aksen hijau, tanpa palet berlebihan.
- R-30 PASS: referensi digunakan untuk suasana; tidak menyalin astronaut, logo bar, card grid, atau isi produk referensi.

## Regresi tema dan sliding

Review source terpisah tidak menemukan blocker. Browser mendeteksi kontras CTA
sementara turun saat warna tema bertransisi; transisi warna tombol dihapus.
Header pada 200% sempat overflow setelah tombol tema ditambah; flex-wrap
mempertahankan semua kontrol. Kedua regresi dan suite akhir sekarang lolos.
PNG asli tidak diedit atau diganti, karena sudah transparan.
