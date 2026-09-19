import {
  FiArrowRight,
  FiArrowUpRight,
  FiBarChart2,
  FiCheck,
  FiCheckCircle,
  FiDatabase,
  FiFileText,
  FiGrid,
  FiLayers,
  FiMessageCircle,
  FiRefreshCw,
  FiShield,
  FiSliders,
  FiTarget,
  FiZap,
  FiBookOpen,
  FiBriefcase,
  FiUser,
  FiPlus,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import SiteHeader from "@/components/SiteHeader";
import {
  SalesPreview,
  CleaningPreview,
  WorkflowPreview,
} from "@/components/DemoVisuals";
import { faqs, services, whatsappUrl } from "@/lib/site";

const icons = {
  analysis: FiBarChart2,
  dashboard: FiGrid,
  automation: FiZap,
  collection: FiDatabase,
};

function ContactLink({ children, service, className = "text-link" }) {
  return (
    <a
      className={className}
      href={whatsappUrl(service)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <FiArrowUpRight aria-hidden="true" />
    </a>
  );
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {children && <p className="section-intro">{children}</p>}
    </div>
  );
}

const projects = [
  {
    title: "Sales Dashboard",
    category: "DASHBOARD & BI",
    visual: <SalesPreview />,
    problem: "Angka penjualan bulanan sulit dibandingkan dalam tabel mentah.",
    approach:
      "Merangkum penjualan, menghitung rata-rata, dan memvisualisasikan tren per bulan.",
    output:
      "Contoh dashboard dengan total Rp120 juta dan rata-rata Rp20 juta dari enam baris data sintetis. Angka ini hanya ilustrasi, bukan hasil bisnis klien.",
    tools: "CSV · Visualisasi web",
    file: "/demos/penjualan.csv",
    fileLabel: "Unduh data demo penjualan",
    detail:
      "Januari–Juni: 12, 18, 15, 24, 21, dan 30 juta rupiah. Tabel sumber dapat diunduh untuk memeriksa perhitungan.",
  },
  {
    title: "Data Cleaning Case",
    category: "DATA ANALYSIS",
    visual: <CleaningPreview />,
    problem: "Penamaan tidak konsisten, baris duplikat, dan kategori kosong.",
    approach:
      "Menyeragamkan format, memeriksa duplikat, dan menandai nilai yang perlu konfirmasi.",
    output:
      "Contoh dataset rapi beserta catatan perubahan. Kategori yang belum diketahui tetap ditandai untuk ditinjau.",
    tools: "CSV · Pemeriksaan data",
    file: "/demos/cleaning-sebelum.csv",
    fileLabel: "Unduh data sebelum cleaning",
    secondFile: "/demos/cleaning-sesudah.csv",
    secondLabel: "Unduh hasil cleaning",
    detail:
      "Pada contoh ini, baris Kopi Susu yang sama setelah normalisasi digabung dengan asumsi satu baris per produk. Pada data transaksi, kemiripan nama saja tidak cukup untuk menghapus baris.",
  },
  {
    title: "Reporting Automation",
    category: "AUTOMATION",
    visual: <WorkflowPreview />,
    problem: "Rekap harus disusun ulang dari file penjualan bulanan.",
    approach:
      "Menggabungkan periode dan menghitung ringkasan dengan aturan yang konsisten.",
    output:
      "Contoh rekap total, rata-rata, serta bulan dengan penjualan tertinggi dari dataset demo yang sama.",
    tools: "CSV · Alur pemrosesan data",
    file: "/demos/rekap-penjualan.csv",
    fileLabel: "Unduh contoh laporan rekap",
    detail:
      "Simulasi alur: baca file bulanan → samakan kolom → validasi angka → gabungkan data → hitung ringkasan → ekspor laporan. Integrasi dan penjadwalan otomatis disesuaikan saat scope proyek dibahas.",
  },
  {
    title: "Data Collection Case",
    category: "COLLECTION & SCRAPING",
    visual: <WorkflowPreview collection />,
    problem: "Informasi produk perlu diubah menjadi tabel yang terstruktur.",
    approach:
      "Memetakan nama, kategori, dan harga dari contoh katalog sintetis.",
    output:
      "Contoh katalog CSV dengan kolom yang konsisten. Demo ini tidak mengambil data dari situs pihak ketiga.",
    tools: "Katalog sintetis · CSV",
    file: "/demos/katalog.csv",
    fileLabel: "Unduh contoh dataset katalog",
    detail:
      "Sumber demo: Kopi Susu / Minuman / Rp18.000 dan Roti / Makanan / Rp12.000. Pada proyek web scraping, akses, ketentuan situs, robots, struktur halaman, dan batasan teknis diperiksa lebih dulu.",
  },
];

export default function Home() {
  return (
    <>
      <a href="#konten" className="skip-link">
        Langsung ke konten
      </a>
      <SiteHeader />
      <main id="konten">
        <section
          id="beranda"
          className="hero container"
          aria-labelledby="hero-title"
        >
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> PRACTICAL DATA SERVICES
            </p>
            <h1 id="hero-title">
              Data berantakan?
              <br />
              Jadikan lebih
              <br />
              <span>siap dipakai.</span>
            </h1>
            <p className="hero-description">
              YOData membantu membersihkan, menganalisis, memvisualisasikan, dan
              mengotomatisasi data untuk kebutuhan riset, pekerjaan, maupun
              bisnis.
            </p>
            <div className="hero-actions">
              <ContactLink className="button button-navy">
                <FaWhatsapp aria-hidden="true" /> Konsultasi Gratis
              </ContactLink>
              <a className="button button-outline" href="#layanan">
                Lihat Layanan <FiArrowRight aria-hidden="true" />
              </a>
            </div>
            <a className="price-anchor" href="#harga">
              <span>
                <FiCheckCircle aria-hidden="true" /> Layanan mulai dari{" "}
                <strong>Rp75.000</strong>
              </span>
              <span>
                Untuk basic data cleaning <FiArrowRight aria-hidden="true" />
              </span>
            </a>
          </div>
          <div className="hero-visual">
            <div className="input-label">
              <FiLayers aria-hidden="true" />
              <span>
                Data mentah <span className="muted">/ Excel, CSV, Sheets</span>
              </span>
              <FiArrowRight aria-hidden="true" />
            </div>
            <SalesPreview hero />
            <div className="output-label">
              <span className="output-check">
                <FiCheck aria-hidden="true" />
              </span>
              <div>
                <strong>Lebih rapi. Lebih mudah dibaca.</strong>
                <span>Dari dataset ke output yang berguna.</span>
              </div>
            </div>
            <p className="hero-demo-note">
              Ilustrasi layanan · Demo dengan data sintetis
            </p>
          </div>
        </section>

        <div className="tools-strip">
          <div className="container tools-inner">
            <span>Tools mengikuti kebutuhan data Anda</span>
            <div>
              <span>Excel</span>
              <span>Google Sheets</span>
              <span>Python</span>
              <span>R / SPSS</span>
              <span>Power BI</span>
              <span>Looker Studio</span>
            </div>
          </div>
        </div>

        <section
          className="section container problem-section"
          aria-labelledby="problems-title"
        >
          <div className="section-heading compact">
            <div>
              <p className="eyebrow">MULAI DARI MASALAHNYA</p>
              <h2 id="problems-title">Ada yang terasa familiar?</h2>
            </div>
            <p className="section-intro">
              Data sudah ada. Membuatnya berguna
              <br className="desktop-break" /> kadang butuh bantuan.
            </p>
          </div>
          <div className="problem-grid">
            {[
              [
                FiLayers,
                "Data berantakan",
                "Duplikat, nilai kosong, dan format yang tidak konsisten.",
              ],
              [
                FiRefreshCw,
                "Laporan masih manual",
                "Rekap Excel yang berulang setiap hari atau minggu.",
              ],
              [
                FiBarChart2,
                "Sulit membaca angka",
                "Banyak data, tetapi belum jelas informasi mana yang penting.",
              ],
              [
                FiDatabase,
                "Butuh data tambahan",
                "Informasi tersebar dan perlu dikumpulkan dari berbagai sumber.",
              ],
            ].map(([Icon, title, description]) => (
              <article key={title}>
                <Icon className="problem-icon" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="layanan" className="section soft-section">
          <div className="container">
            <SectionHeading
              eyebrow="LAYANAN YODATA"
              title={
                <>
                  Bantuan yang tepat,
                  <br />
                  untuk kebutuhan data Anda.
                </>
              }
            >
              Dari merapikan satu dataset hingga membuat dashboard dan alur
              laporan yang lebih praktis.
            </SectionHeading>
            <div className="services-grid">
              {services.map((service, index) => {
                const Icon = icons[service.icon];
                return (
                  <article className="service-card" key={service.title}>
                    <div className="service-top">
                      <span className="icon-box">
                        <Icon aria-hidden="true" />
                      </span>
                      <span className="card-number">0{index + 1}</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul className="check-list">
                      {service.examples.map((item) => (
                        <li key={item}>
                          <FiCheck aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="tool-label">{service.tools}</p>
                    <div className="service-price">
                      <span>
                        Mulai dari <strong>{service.price}</strong>
                      </span>
                      <small>{service.note}</small>
                    </div>
                    <ContactLink service={service.title}>
                      {service.cta}
                    </ContactLink>
                  </article>
                );
              })}
            </div>
            <div className="section-footnote">
              <p>
                Scraping bergantung pada akses yang diizinkan, aturan robots,
                ketentuan situs, dan batasan teknis.
              </p>
              <ContactLink>Belum yakin? Konsultasikan kebutuhan</ContactLink>
            </div>
          </div>
        </section>

        <section id="harga" className="section container">
          <SectionHeading
            eyebrow="HARGA YANG TERBUKA"
            title="Mulai kecil. Sesuai kebutuhan."
          >
            Tidak harus proyek besar. Mulai dari pekerjaan sederhana dengan
            scope dan biaya yang jelas.
          </SectionHeading>
          <div className="pricing-grid">
            <article className="pricing-card featured">
              <div className="offer-label">LANGKAH PERTAMA UNTUK DATA ANDA</div>
              <span className="plan-name">Basic</span>
              <h3>Basic Data Cleaning</h3>
              <div className="price">
                <span>Mulai dari</span>
                <strong>Rp75.000</strong>
              </div>
              <p>Untuk persiapan dan cleaning dasar pada dataset sederhana.</p>
              <ul className="check-list">
                {[
                  "Perapian format data",
                  "Pemeriksaan duplikat",
                  "Pemeriksaan nilai kosong",
                  "Pemeriksaan konsistensi dasar",
                  "File hasil cleaning",
                ].map((item) => (
                  <li key={item}>
                    <FiCheck aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <ContactLink
                className="button button-green"
                service="Basic Data Cleaning mulai Rp75.000"
              >
                Mulai dari Rp75k → Konsultasi
              </ContactLink>
              <small>
                Belum termasuk analisis statistik, dashboard, atau otomatisasi.
              </small>
            </article>
            <article className="pricing-card">
              <span className="plan-name">Standard</span>
              <h3>Kenali isi data Anda</h3>
              <div className="price">
                <span>Mulai dari</span>
                <strong>Rp150.000</strong>
              </div>
              <p>Untuk ringkasan data dan pemahaman awal yang lebih jelas.</p>
              <ul className="check-list">
                <li>
                  <FiCheck aria-hidden="true" />
                  Cleaning & analisis deskriptif
                </li>
                <li>
                  <FiCheck aria-hidden="true" />
                  Visualisasi sederhana
                </li>
                <li>
                  <FiCheck aria-hidden="true" />
                  Interpretasi dasar
                </li>
              </ul>
              <ContactLink
                className="button button-outline"
                service="paket Standard"
              >
                Diskusikan analisis
              </ContactLink>
            </article>
            <article className="pricing-card">
              <span className="plan-name">Custom</span>
              <h3>Untuk kebutuhan khusus</h3>
              <div className="price">
                <span>Mulai dari</span>
                <strong>Rp300.000</strong>
              </div>
              <p>
                Scope dirancang berdasarkan masalah dan output yang diperlukan.
              </p>
              <ul className="check-list">
                <li>
                  <FiCheck aria-hidden="true" />
                  Dashboard atau analisis lanjutan
                </li>
                <li>
                  <FiCheck aria-hidden="true" />
                  Automation atau scraping
                </li>
                <li>
                  <FiCheck aria-hidden="true" />
                  Output & dokumentasi sesuai scope
                </li>
              </ul>
              <ContactLink
                className="button button-outline"
                service="proyek Custom"
              >
                Bahas proyek Anda
              </ContactLink>
            </article>
          </div>
          <p className="pricing-note">
            <FiSliders aria-hidden="true" />
            Harga akhir disesuaikan dengan jumlah data, kompleksitas analisis,
            tools, dan output yang dibutuhkan. Setiap paket memiliki scope
            tersendiri; harga Custom tidak mencakup semua layanan sekaligus.
          </p>
        </section>

        <section id="proyek" className="section soft-section">
          <div className="container">
            <SectionHeading
              eyebrow="PORTFOLIO / SHOWCASE"
              title={
                <>
                  Bukan sekadar angka.
                  <br />
                  Lihat bentuk hasilnya.
                </>
              }
            >
              Contoh pendekatan dan output yang dapat didiskusikan untuk
              kebutuhan Anda. Semua contoh berikut adalah demo dengan data
              sintetis, bukan proyek klien.
            </SectionHeading>
            <div className="portfolio-grid">
              {projects.map((project) => (
                <article className="portfolio-card" key={project.title}>
                  {project.visual}
                  <div className="portfolio-content">
                    <div className="portfolio-meta">
                      <span>{project.category}</span>
                      <span className="demo-pill">Demo Case Study</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.problem}</p>
                    <p className="approach">
                      <strong>Pendekatan</strong> {project.approach}
                    </p>
                    <div className="portfolio-tools">{project.tools}</div>
                    <details className="case-details">
                      <summary>
                        Lihat proses & output <FiPlus aria-hidden="true" />
                      </summary>
                      <div>
                        <p>{project.output}</p>
                        <p>{project.detail}</p>
                        <a href={project.file} download>
                          {project.fileLabel}{" "}
                          <FiArrowRight aria-hidden="true" />
                        </a>
                        {project.secondFile && (
                          <a href={project.secondFile} download>
                            {project.secondLabel}{" "}
                            <FiArrowRight aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </details>
                    <ContactLink service={project.title}>
                      Diskusikan kebutuhan serupa
                    </ContactLink>
                  </div>
                </article>
              ))}
            </div>
            <div className="portfolio-footer">
              <span>Butuh hasil seperti ini untuk data Anda?</span>
              <ContactLink>Mari diskusikan</ContactLink>
            </div>
          </div>
        </section>

        <section id="cara-kerja" className="section container">
          <SectionHeading
            eyebrow="CARA KERJA"
            title="Jelas dari awal sampai hasil."
          >
            Kebutuhan, biaya, dan output disepakati sebelum pengerjaan dimulai.
          </SectionHeading>
          <ol className="steps-grid">
            {[
              [
                "Ceritakan kebutuhan",
                "Jelaskan masalah, contoh struktur data, dan hasil yang Anda harapkan melalui WhatsApp.",
              ],
              [
                "Cek scope",
                "YOData meninjau kebutuhan dan kondisi data, lalu membahas biaya serta estimasi waktu.",
              ],
              [
                "Kerjakan",
                "Data dibersihkan, dianalisis, divisualisasikan, atau diotomatisasi sesuai scope yang disepakati.",
              ],
              [
                "Terima hasil",
                "Terima output beserta penjelasan atau dokumentasi sesuai kesepakatan.",
              ],
            ].map(([title, description], index) => (
              <li key={title}>
                <span className="step-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="why-section section">
          <div className="container">
            <SectionHeading
              eyebrow="KENAPA YODATA?"
              title="Pekerjaan data, dengan pendekatan yang masuk akal."
            >
              Fokus pada hasil yang bisa digunakan dan proses yang mudah Anda
              ikuti.
            </SectionHeading>
            <div className="why-grid">
              {[
                [
                  FiTarget,
                  "Praktis",
                  "Output mengikuti kebutuhan nyata, tanpa kompleksitas yang tidak diperlukan.",
                ],
                [
                  FiFileText,
                  "Transparan",
                  "Ruang lingkup, harga, dan hasil akhir dibahas sebelum mulai.",
                ],
                [
                  FiBarChart2,
                  "Berfokus pada data",
                  "Cleaning, analisis, dan visualisasi dikerjakan dengan alur yang sistematis.",
                ],
                [
                  FiMessageCircle,
                  "Komunikasi jelas",
                  "Temuan dan batasan analisis dijelaskan dalam bahasa yang mudah dipahami.",
                ],
                [
                  FiSliders,
                  "Fleksibel",
                  "Dari persiapan data sederhana sampai proyek dengan kebutuhan khusus.",
                ],
                [
                  FiShield,
                  "Menjaga privasi",
                  "Data pelanggan tidak ditampilkan ke publik tanpa izin. Kebutuhan penanganan data dibahas di awal.",
                ],
              ].map(([Icon, title, description]) => (
                <article key={title}>
                  <Icon aria-hidden="true" />
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container">
          <SectionHeading
            eyebrow="UNTUK SIAPA?"
            title="Beragam kebutuhan. Satu fokus: data."
          >
            Layanan yang dapat disesuaikan untuk riset, operasional bisnis, dan
            pekerjaan sehari-hari.
          </SectionHeading>
          <div className="audience-grid">
            {[
              [
                FiBookOpen,
                "Mahasiswa & Peneliti",
                "Cleaning, analisis statistik, visualisasi, dan konsultasi data untuk mendukung riset.",
              ],
              [
                FiBriefcase,
                "UMKM & Bisnis",
                "Dashboard penjualan, laporan kinerja, serta otomatisasi rekap untuk usaha dan tim kecil.",
              ],
              [
                FiUser,
                "Profesional & Individu",
                "Persiapan data, analisis, pengumpulan data, dan pekerjaan data sesuai kebutuhan.",
              ],
            ].map(([Icon, title, description]) => (
              <article key={title}>
                <Icon className="problem-icon" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="research-callout">
            <div>
              <p className="eyebrow">RESEARCH & ACADEMIC DATA SUPPORT</p>
              <h3>Dukungan analisis untuk proses riset Anda.</h3>
              <p>
                Persiapan dataset, konsultasi metode analisis, statistik,
                visualisasi, dan bantuan interpretasi. Hasil dibahas agar Anda
                memahami proses serta batasannya dan dapat melanjutkan riset
                sesuai aturan institusi.
              </p>
            </div>
            <ContactLink
              service="Research & Academic Data Support"
              className="button button-outline"
            >
              Konsultasi data riset
            </ContactLink>
          </div>
        </section>

        <section id="tentang" className="about-section section">
          <div className="container about-grid">
            <div>
              <p className="eyebrow">TENTANG YODATA</p>
              <h2>
                Data yang berguna.
                <br />
                Pendekatan yang praktis.
              </h2>
            </div>
            <div>
              <p>
                YOData adalah penyedia jasa pengolahan data untuk individu,
                peneliti, dan bisnis di Indonesia. Fokusnya sederhana: membantu
                mengubah data mentah menjadi informasi, laporan, dan alur kerja
                yang dapat digunakan.
              </p>
              <p>
                YOData memadukan analisis data, penalaran statistik, dashboard,
                dan otomatisasi. Tools dipilih sesuai kebutuhan proyek, dengan
                ruang lingkup yang jelas dan penjelasan yang mudah dipahami.
              </p>
              <a className="text-link" href="#layanan">
                Temukan layanan yang sesuai <FiArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="faq" className="section container faq-section">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2>
              Sebelum
              <br />
              kita mulai.
            </h2>
            <p>
              Beberapa hal yang mungkin
              <br className="desktop-break" /> ingin Anda ketahui.
            </p>
            <ContactLink>Tanyakan lewat WhatsApp</ContactLink>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details className="faq-item" key={question}>
                <summary>
                  {question}
                  <FiPlus aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final-section">
          <div className="container final-inner">
            <div>
              <p className="eyebrow">MULAI DARI SATU PERCAKAPAN</p>
              <h2>
                Punya data yang
                <br />
                perlu dibereskan?
              </h2>
              <p>
                Kirim kebutuhan Anda. YOData akan meninjau scope
                <br className="desktop-break" /> dan memberikan estimasi layanan
                yang sesuai.
              </p>
            </div>
            <div className="final-actions">
              <ContactLink className="button button-green">
                <FaWhatsapp aria-hidden="true" />
                Konsultasi via WhatsApp
              </ContactLink>
              <span>
                Layanan mulai dari <strong>Rp75.000</strong>
              </span>
              <small>Basic data cleaning · Harga mengikuti scope</small>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer container">
        <div>
          <a className="brand" href="#beranda">
            YOData<span className="brand-dot">.</span>
          </a>
          <p>Practical data services. Indonesia.</p>
        </div>
        <p>© {new Date().getFullYear()} YOData</p>
        <div className="footer-links">
          <a
            href="https://instagram.com/yodata.id"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram <FiArrowUpRight aria-hidden="true" />
          </a>
          <ContactLink>WhatsApp</ContactLink>
        </div>
      </footer>
      <a
        className="floating-contact"
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Konsultasi dengan YOData melalui WhatsApp"
      >
        <FaWhatsapp aria-hidden="true" />
      </a>
    </>
  );
}
