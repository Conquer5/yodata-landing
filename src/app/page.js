import { FiArrowDown, FiArrowUpRight, FiPlus } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import SiteHeader from "@/components/SiteHeader";
import Interactions from "@/components/Interactions";
import ScrollStory from "@/components/ScrollStory";
import { HeroDataFlow, DataFlow } from "@/components/DemoVisuals";
import { faqs, services, whatsappUrl } from "@/lib/site";

function ContactLink({ children, service, className = "text-link" }) {
  return <a className={className} href={whatsappUrl(service)} target="_blank" rel="noopener noreferrer">{children}</a>;
}

const examples = {
  "Data Cleaning": [["/demos/cleaning-sebelum.csv", "Contoh sebelum cleaning"], ["/demos/cleaning-sesudah.csv", "Contoh setelah cleaning"]],
  "Dashboard & BI": [["/demos/penjualan.csv", "Data demo dashboard"]],
  Automation: [["/demos/rekap-penjualan.csv", "Contoh laporan rekap"]],
  "Data Collection & Scraping": [["/demos/katalog.csv", "Contoh dataset katalog"]],
};

export default function Home() {
  return (
    <>
      <a href="#konten" className="skip-link">Langsung ke konten</a>
      <Interactions />
      <SiteHeader />
      <main id="konten">
        <section id="beranda" className="hero" aria-labelledby="hero-title">
          <div className="hero-copy container">
            <h1 id="hero-title">Data kamu.<br /><span>Kemungkinan baru.</span></h1>
            <p>Dari dashboard dan statistik hingga machine learning.<br className="desktop-break" /> Pendekatan yang tepat untuk pertanyaan yang kamu punya.</p>
            <div className="hero-actions">
              <ContactLink className="button">Diskusikan proyekmu <FaWhatsapp aria-hidden="true" /></ContactLink>
              <a className="hero-explore" href="#eksplorasi">Lihat kemungkinannya <FiArrowDown aria-hidden="true" /></a>
            </div>
          </div>
          <HeroDataFlow />
          <div className="hero-baseline container"><span>Untuk riset, pekerjaan, dan bisnis.</span><span>Indonesia · YOData</span></div>
        </section>

        <section id="eksplorasi" className="explore-section container" aria-labelledby="explore-title">
          <div className="section-heading explore-heading">
            <p className="section-label">Eksplorasi</p>
            <h2 id="explore-title">Kebutuhan berbeda.<br /><span>Arah yang tepat.</span></h2>
            <p>Data yang sama bisa membuka banyak kemungkinan.<br className="desktop-break" /> Mulai dari apa yang ingin kamu capai.</p>
          </div>
          <ScrollStory />
        </section>

        <section id="layanan" className="services-section section container" aria-labelledby="services-title">
          <div className="section-heading split-heading">
            <div><p className="section-label">Layanan & harga awal</p><h2 id="services-title">Ada yang bisa<br /><span>kita kerjakan.</span></h2></div>
            <p>Mulai dari satu dataset sampai kebutuhan model yang lebih kompleks. Buka layanan untuk melihat cakupannya.</p>
          </div>
          <div className="service-list">
            {services.map((service, index) => (
              <details className="service-item" key={service.title}>
                <summary><span className="service-number">0{index + 1}</span><h3>{service.title}</h3><span className="service-price">{service.price ? <><small>Mulai dari</small>{service.price}</> : <span>Sesuai scope</span>}</span><FiPlus aria-hidden="true" /></summary>
                <div className="service-body">
                  <div><p>{service.description}</p><p className="service-tools">{service.tools}</p></div>
                  <div><ul>{service.examples.map(item => <li key={item}>{item}</li>)}</ul><p className="scope-note">{service.note}</p><ContactLink service={service.title}>{service.cta}</ContactLink>
                    {examples[service.title] && <div className="service-downloads"><span>Contoh CSV sintetis, bukan data klien.</span>{examples[service.title].map(([file, label]) => <a key={file} href={file} download>{label}</a>)}</div>}
                  </div>
                </div>
              </details>
            ))}
          </div>
          <p className="pricing-footnote">Harga mulai berlaku untuk scope sederhana. Biaya akhir disepakati setelah data, metode, dan output ditinjau.</p>
        </section>

        <section id="cara-kerja" className="process-section section" aria-labelledby="process-title">
          <div className="container process-layout">
            <div><p className="section-label">Cara kerja</p><h2 id="process-title">Mulai dari<br /><span>percakapan.</span></h2><p className="process-intro">Belum tahu metode atau tools yang dibutuhkan? Ceritakan dulu masalahnya.</p><ContactLink>Bahas kebutuhanmu</ContactLink></div>
            <ol className="process-list">
              {[
                ["Ceritakan kebutuhanmu", "Sampaikan tujuan, contoh struktur data, dan output yang kamu harapkan lewat WhatsApp."],
                ["Sepakati arah & biaya", "Kita tinjau data, pilih pendekatan, lalu sepakati scope, biaya, waktu, dan revisi."],
                ["Pengerjaan sesuai scope", "Data diproses dengan metode yang sesuai. Temuan atau batasan yang relevan ikut dibahas."],
                ["Terima hasil & penjelasan", "Output diserahkan beserta penjelasan atau dokumentasi sesuai kesepakatan."],
              ].map(([title, description], index) => <li key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}
            </ol>
          </div>
        </section>

        <section id="faq" className="faq-section section container" aria-labelledby="faq-title">
          <div><p className="section-label">Sebelum mulai</p><h2 id="faq-title">Mungkin ini<br /><span>pertanyaanmu.</span></h2></div>
          <div className="faq-list">{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<FiPlus aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </section>

        <section id="kontak" className="contact-section container" aria-labelledby="contact-title">
          <p className="section-label">Giliran data kamu.</p>
          <h2 id="contact-title">Kita mulai<br />dari <span>mana?</span></h2>
          <p>Kamu bawa pertanyaannya.<br />Kita diskusikan cara mengerjakannya.</p>
          <ContactLink className="button">Ceritakan kebutuhanmu <FaWhatsapp aria-hidden="true" /></ContactLink>
          <p className="contact-note">Untuk konsultasi awal, cukup kirim struktur atau sampel data yang sudah disamarkan.</p>
          <DataFlow flipped origin="HASIL" left="Insight untuk riset" right="Keputusan untuk bisnis" />
        </section>
      </main>
      <footer className="site-footer container">
        <div><a className="brand" href="#beranda">YOData<span className="brand-dot">.</span></a><p>Data, with a direction.</p></div>
        <div className="footer-links"><a href="https://instagram.com/yodata.id" target="_blank" rel="noopener noreferrer">Instagram <FiArrowUpRight aria-hidden="true" /></a><a href="https://www.tiktok.com/@yodata.id" target="_blank" rel="noopener noreferrer">TikTok <FiArrowUpRight aria-hidden="true" /></a><ContactLink>WhatsApp <FiArrowUpRight aria-hidden="true" /></ContactLink></div>
        <p className="copyright">© {new Date().getFullYear()} YOData · Indonesia</p>
      </footer>
    </>
  );
}
