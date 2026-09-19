export const whatsappNumber = "6285189345001";

export function whatsappUrl(service) {
  const message = service
    ? `Halo YOData, saya tertarik dengan layanan ${service}. Saya ingin konsultasi mengenai kebutuhan data saya.`
    : "Halo YOData, saya ingin konsultasi mengenai kebutuhan pengolahan data saya.";
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  ["Layanan", "layanan"],
  ["Portfolio", "proyek"],
  ["Cara Kerja", "cara-kerja"],
  ["Tentang", "tentang"],
  ["FAQ", "faq"],
];

export const services = [
  {
    icon: "analysis",
    title: "Data Analysis",
    description:
      "Dari data mentah menjadi informasi yang bisa dipahami dan digunakan.",
    examples: [
      "Cleaning & persiapan data",
      "Analisis eksploratif & statistik",
      "Visualisasi & interpretasi",
    ],
    tools: "Excel · Python · R · SPSS",
    price: "Rp75.000",
    note: "Untuk basic data cleaning",
    cta: "Diskusikan data Anda",
  },
  {
    icon: "dashboard",
    title: "Dashboard & BI",
    description:
      "Pantau penjualan dan kinerja dalam laporan yang lebih mudah dibaca.",
    examples: [
      "Dashboard penjualan & KPI",
      "Laporan Excel / Google Sheets",
      "Dashboard interaktif",
    ],
    tools: "Power BI · Looker Studio · Streamlit",
    price: "Rp300.000",
    note: "Scope dashboard sederhana",
    cta: "Rencanakan dashboard",
  },
  {
    icon: "automation",
    title: "Automation",
    description:
      "Kurangi pekerjaan data manual yang harus diulang setiap hari atau minggu.",
    examples: [
      "Otomatisasi Excel & Google Sheets",
      "Penggabungan data antarfile",
      "Pemrosesan & laporan berkala",
    ],
    tools: "Python · Excel · Google Sheets",
    price: "Rp300.000",
    note: "Scope otomatisasi sederhana",
    cta: "Diskusikan alur kerja",
  },
  {
    icon: "collection",
    title: "Data Collection & Scraping",
    description:
      "Kumpulkan informasi dari sumber yang sesuai menjadi dataset terstruktur.",
    examples: [
      "Pengumpulan data web",
      "Ekstraksi & pengolahan data",
      "Persiapan dataset",
    ],
    tools: "Python · CSV · Excel",
    price: "Rp300.000",
    note: "Setelah cek kelayakan sumber",
    cta: "Cek kebutuhan data",
  },
];

export const faqs = [
  [
    "Berapa harga jasanya?",
    "Basic Data Cleaning mulai dari Rp75.000. Standard mulai dari Rp150.000 untuk cleaning dan analisis deskriptif sederhana. Proyek Custom mulai dari Rp300.000. Harga akhir mengikuti jumlah data, kompleksitas, tools, dan output; scope serta biaya disepakati sebelum pengerjaan.",
  ],
  [
    "Data saya masih berantakan, apakah bisa?",
    "Bisa. Kirim gambaran masalah dan contoh struktur datanya. YOData dapat membantu merapikan format, memeriksa duplikat, nilai kosong, serta konsistensi. Penanganan nilai kosong atau data yang meragukan dibahas sesuai konteks, bukan diisi sembarangan.",
  ],
  [
    "Bisa untuk kebutuhan bisnis?",
    "Bisa, termasuk dashboard penjualan, pemantauan KPI, rekap laporan, penggabungan file, serta otomatisasi pekerjaan data untuk UMKM dan tim kecil.",
  ],
  [
    "Bisa untuk penelitian atau skripsi?",
    "Bisa melalui dukungan cleaning, analisis statistik, visualisasi, konsultasi metode analisis, dan penjelasan hasil. Peneliti tetap bertanggung jawab atas substansi, penulisan, dan kepatuhan pada aturan institusinya.",
  ],
  [
    "Berapa lama pengerjaannya?",
    "Estimasi waktu diberikan setelah data, kebutuhan, dan output ditinjau. Kompleksitas analisis, kondisi data, serta ruang lingkup revisi akan dibahas sebelum pengerjaan dimulai.",
  ],
  [
    "Bagaimana kerahasiaan data saya?",
    "Untuk konsultasi awal, cukup kirim struktur atau sampel yang sudah disamarkan. Data pelanggan digunakan untuk scope yang disepakati dan tidak ditampilkan sebagai portofolio tanpa izin. Jika ada kebutuhan khusus terkait akses, penyimpanan, atau penghapusan file, sampaikan sebelum berbagi data.",
  ],
  [
    "Bagaimana cara memulai?",
    "Klik tombol WhatsApp, lalu ceritakan kebutuhan, format atau contoh struktur data, output yang diharapkan, dan tenggat jika ada. YOData akan meninjau scope dan memberikan estimasi yang sesuai.",
  ],
  [
    "Apakah bisa proyek custom dan scraping?",
    "Bisa didiskusikan. Kelayakan ditinjau lebih dulu berdasarkan sumber data, akses yang diizinkan, aturan robots, ketentuan situs, dan batasan teknis. Tidak semua website dapat atau boleh di-scrape.",
  ],
];
