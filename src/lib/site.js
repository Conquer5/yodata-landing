export const whatsappNumber = "6285189345001";

export function whatsappUrl(service) {
  const message = service
    ? `Halo YOData, saya tertarik dengan layanan ${service}. Saya ingin konsultasi mengenai kebutuhan data saya.`
    : "Halo YOData, saya ingin konsultasi mengenai kebutuhan pengolahan data saya.";
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  ["Eksplorasi", "eksplorasi"],
  ["Layanan & harga", "layanan"],
  ["Cara kerja", "cara-kerja"],
  ["FAQ", "faq"],
];

export const services = [
  {
    title: "Data Cleaning",
    description: "Mulai dengan fondasi yang rapi. Periksa format, duplikat, nilai kosong, dan konsistensi dataset sebelum melangkah ke analisis.",
    examples: ["Normalisasi format dan kategori", "Pemeriksaan duplikat dan nilai kosong", "Dataset hasil cleaning dan catatan perubahan"],
    tools: "Excel · Google Sheets · Python",
    price: "Rp75.000",
    note: "Untuk cleaning dasar pada dataset sederhana.",
    cta: "Diskusikan cleaning data",
  },
  {
    title: "Analisis Statistik",
    description: "Punya pertanyaan penelitian? Kita pilih pendekatan statistik yang sesuai, periksa asumsi, lalu bahas interpretasi dan batasan hasilnya.",
    examples: ["Statistik deskriptif dan eksplorasi", "Uji hipotesis, korelasi, dan regresi", "Pemilihan metode, pemeriksaan asumsi, dan interpretasi"],
    tools: "SPSS · R · Python · Excel",
    price: "Rp150.000",
    note: "Untuk analisis deskriptif sederhana. Uji lanjutan mengikuti scope.",
    cta: "Diskusikan analisis statistik",
  },
  {
    title: "Dashboard & BI",
    description: "Ubah data yang sulit dipantau menjadi tampilan yang membantu membaca tren, membandingkan periode, dan melihat indikator yang relevan.",
    examples: ["Dashboard penjualan atau operasional", "Visualisasi dan indikator sesuai kebutuhan", "Filter dan laporan interaktif sesuai scope"],
    tools: "Power BI · Looker Studio · Excel · Streamlit",
    price: "Rp150.000",
    note: "Untuk dashboard sederhana. Sumber data dan interaksi memengaruhi biaya.",
    cta: "Rencanakan dashboard",
  },
  {
    title: "Machine Learning & Deep Learning",
    description: "Dari prediksi hingga penemuan pola. Pendekatan ditentukan oleh jenis data, tujuan, ketersediaan label, dan cara mengevaluasi model.",
    examples: ["Tabular: klasifikasi, regresi, dan prediksi", "Citra dan NLP: klasifikasi gambar atau teks", "Unsupervised learning: clustering dan eksplorasi pola", "Deep learning, transformer, dan embedding sesuai kebutuhan"],
    tools: "Python · scikit-learn · TensorFlow / PyTorch",
    price: null,
    note: "Estimasi setelah meninjau dataset, metode, evaluasi, dan kebutuhan komputasi.",
    cta: "Diskusikan kebutuhan model",
  },
  {
    title: "Automation",
    description: "Input dan rekap yang dikerjakan berulang bisa dibuat menjadi alur otomatis, dengan validasi serta penanganan kesalahan yang sesuai.",
    examples: ["Otomatisasi Excel dan Google Sheets", "Penggabungan dan pemrosesan banyak file", "Rekap serta laporan berkala sesuai alur kerja"],
    tools: "Python · Excel · Google Sheets",
    price: null,
    note: "Estimasi mengikuti alur kerja, integrasi, dan frekuensi proses.",
    cta: "Diskusikan alur kerja",
  },
  {
    title: "Data Collection & Scraping",
    description: "Informasi masih tersebar? Kumpulkan dari sumber yang sesuai menjadi dataset terstruktur yang siap dipakai.",
    examples: ["Pengumpulan informasi dari sumber yang diizinkan", "Ekstraksi, perapian, dan penyusunan kolom", "Output CSV atau Excel sesuai kebutuhan"],
    tools: "Python · CSV · Excel",
    price: "Rp150.000",
    note: "Untuk pengambilan data sederhana, setelah cek kelayakan sumber.",
    cta: "Cek kebutuhan scraping",
  },
];

export const faqs = [
  ["Apakah harga yang tertera sudah pasti?", "Harga tersebut adalah harga mulai untuk scope sederhana. Cleaning dasar mulai Rp75.000; statistik deskriptif sederhana, dashboard sederhana, dan scraping sederhana mulai Rp150.000. Biaya akhir mengikuti kondisi dan jumlah data, metode, tools, output, serta kompleksitas. Model dan automasi diestimasi setelah kebutuhan ditinjau. Scope dan biaya disepakati sebelum pengerjaan."],
  ["Bisa untuk riset atau skripsi dengan SPSS?", "Bisa untuk persiapan data, pemilihan metode, analisis statistik dengan SPSS atau tools lain, dan penjelasan hasil. Metode disesuaikan dengan pertanyaan riset serta asumsi analisis. Peneliti tetap bertanggung jawab atas substansi, penulisan, dan aturan institusinya."],
  ["Jenis model apa yang bisa didiskusikan?", "Klasifikasi, regresi atau prediksi pada data tabular; pengolahan citra dan NLP; serta unsupervised learning seperti clustering. Deep learning, transformer, dan embedding dapat dibahas sesuai dataset, tujuan, kebutuhan komputasi, dan evaluasi. Tidak ada jaminan angka akurasi sebelum eksperimen."],
  ["Bagaimana waktu pengerjaan dan kerahasiaan data?", "Estimasi diberikan setelah kebutuhan dan kondisi data ditinjau. Untuk konsultasi awal, cukup kirim struktur atau sampel yang sudah disamarkan. Data digunakan untuk scope yang disepakati dan tidak ditampilkan sebagai portofolio tanpa izin. Kebutuhan akses, penyimpanan, penghapusan file, serta revisi dibahas di awal."],
  ["Apakah semua website bisa di-scrape?", "Tidak semua. Kelayakan diperiksa berdasarkan izin akses, ketentuan situs, robots, struktur sumber, dan batasan teknis. Sumber serta output yang dibutuhkan ditinjau sebelum biaya dan pengerjaan disepakati."],
];
