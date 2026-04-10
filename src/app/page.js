"use client";

import { useEffect, useState, Suspense } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { motion, AnimatePresence } from "framer-motion";
import { FaChartBar, FaChartPie, FaRobot, FaLaptopCode, FaFileExcel, FaCheckCircle, FaClock, FaLightbulb, FaComment, FaUsers } from "react-icons/fa";
import { SiPython, SiR, SiSpss, SiPowerbi, SiTableau, SiExoscale, SiLooker, SiNextdotjs, SiPostgresql } from "react-icons/si";

export default function Home() {
  const [init, setInit] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeStep, setActiveStep] = useState(1);
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
      setTimeout(() => setLoading(false), 1500);
    });
  }, []);

  const faqItems = [
    {
      question: "Apakah bisa untuk skripsi yang sudah mulai dikerjakan?",
      answer: "Tentu bisa! Kami bisa membantu menyelesaikan analisis yang belum selesai atau memperbaiki analisis yang sudah ada. Cukup kirim data dan deskripsi pekerjaan yang sudah dilakukan."
    },
    {
      question: "Berapa lama waktu yang dibutuhkan?",
      answer: "Waktu penyelesaian tergantung kompleksitas data. Untuk skripsi umumnya 3-7 hari kerja. Untuk proyek yang lebih kompleks, kami akan memberikan estimasi waktu yang realistis setelah menerima data Anda."
    },
    {
      question: "Bagaimana sistem pembayaran?",
      answer: "Kami menggunakan sistem pembayaran bertahap: 50% di awal sebagai tanda jadi dan 50% setelah hasil selesai dan Anda puas. Kami juga menerima pembayaran melalui transfer bank atau dompet digital."
    },
    {
      question: "Apakah hasil analisis bisa dijelaskan ke dosen?",
      answer: "Ya, kami menyertakan penjelasan lengkap dalam bahasa Indonesia yang mudah dipahami. Kami juga memberikan panduan untuk menjelaskan hasil analisis kepada dosen, termasuk poin-poin kunci yang perlu ditekankan."
    },
    {
      question: "Apa yang perlu saya siapkan?",
      answer: "Anda perlu menyiapkan data dalam format Excel/SPSS, deskripsi singkat tentang penelitian, dan pertanyaan spesifik yang ingin dijawab. Jika belum memiliki data, kami juga bisa membantu merancang instrumen pengumpulan data."
    },
    {
      question: "Apakah ada garansi hasil?",
      answer: "Kami memberikan 2 kali revisi gratis untuk memastikan hasil sesuai kebutuhan Anda. Jika hasil tidak memenuhi kriteria akademis, kami akan terus merevisi hingga memenuhi standar yang diperlukan."
    }
  ];

  const steps = [
    {
      title: "Kirim data via WA",
      description: "Kirim data dan deskripsi pekerjaan melalui WhatsApp. Kami akan memberikan estimasi harga dan waktu penyelesaian.",
      icon: <FaComment className="text-4xl text-[#61D296]" />
    },
    {
      title: "Kami bersihkan & analisis",
      description: "Tim kami akan membersihkan data, memilih metode analisis yang tepat, dan melakukan proses statistik dengan tools profesional.",
      icon: <FaFileExcel className="text-4xl text-[#61D296]" />
    },
    {
      title: "Dapat hasil + penjelasan",
      description: "Anda akan menerima hasil analisis dalam format yang siap disajikan, dilengkapi dengan video penjelasan dan 2 kali revisi gratis.",
      icon: <FaLightbulb className="text-4xl text-[#61D296]" />
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans relative overflow-hidden">
      
      {/* LOADING SCREEN */}
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
            className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative mb-8"
            >
              <img src="/logo.png" alt="YOData" className="h-28 w-auto" />
              <div className="absolute inset-0 blur-xl bg-[#61D296]/20 rounded-full"></div>
            </motion.div>
            
            <div className="w-40 h-[2px] bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity }}
                className="w-full h-full bg-[#61D296]"
              />
            </div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-4 text-[#61D296] font-mono text-sm tracking-widest"
            >
              LOADING SYSTEM...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

            {/* NAVBAR */}
      <nav className="relative z-30 p-4 md:p-6 bg-white/95 backdrop-blur-xl flex justify-between items-center max-w-6xl mx-auto rounded-b-2xl border-b border-slate-100 shadow-lg">
        <div className="flex-shrink-0">
          {/* LOGO LEBIH BESAR LAGI */}
          <img 
            src="/logo.png" 
            alt="YOData Logo" 
            className="h-12 md:h-16 w-auto max-w-[200px] md:max-w-[280px] object-contain drop-shadow-md" 
          />
        </div>
        
        <div className="hidden md:flex gap-8 text-[11px] font-medium uppercase tracking-[0.2em] text-[#172449]">
          <a href="#layanan" className="hover:text-[#61D296] transition-all duration-300 relative group">
            Layanan
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#61D296] transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#proyek" className="hover:text-[#61D296] transition-all duration-300 relative group">
            Proyek
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#61D296] transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#tentang" className="hover:text-[#61D296] transition-all duration-300 relative group">
            Tentang
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#61D296] transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>
        
        <a href="https://wa.me/6285189345001" target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-gradient-to-r from-[#61D296] to-[#172449] text-white rounded-lg hover:scale-105 transition-all duration-300 font-medium text-xs uppercase tracking-wider shadow-md">
          Konsultasi
        </a>
      </nav>

      {/* HERO SECTION - SIMPLE & TECH STYLE */}
      <div className="relative min-h-[85vh] flex items-center justify-center px-6 pt-12 pb-20 overflow-hidden">
        
        {/* Particles Background - Lebih Subtle */}
        {init && (
          <div className="absolute inset-0 z-0">
            <Particles
              id="tsparticles"
              className="absolute inset-0 w-full h-full"
              options={{
                fpsLimit: 60,
                interactivity: {
                  events: { 
                    onHover: { enable: true, mode: "grab" },
                    onClick: { enable: true, mode: "push" }
                  },
                  modes: { 
                    grab: { 
                      distance: 200, 
                      links: { opacity: 0.6, color: "#61D296", width: 1.5 } 
                    },
                    push: { quantity: 4 }
                  },
                },
                particles: {
                  color: { value: ["#172449", "#61D296"] },
                  links: { 
                    color: "#61D296", 
                    distance: 150, 
                    enable: true, 
                    opacity: 0.4,
                    width: 1
                  },
                  move: { 
                    enable: true, 
                    speed: 0.8,
                    direction: "none",
                    random: true,
                    straight: false,
                    outModes: { default: "bounce" }
                  },
                  number: { 
                    density: { enable: true, area: 800 }, 
                    value: 40
                  },
                  size: { 
                    value: { min: 1, max: 3 },
                    random: true
                  },
                  opacity: {
                    value: 0.6,
                    random: true,
                    anim: { enable: true, speed: 0.8, opacity_min: 0.2, sync: false }
                  }
                },
              }}
            />
          </div>
        )}

        {/* Container Hero - Single Column Centered */}
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 mb-8 rounded-full bg-[#61D296]/10 border border-[#61D296]/20 text-[#172449] text-xs font-medium uppercase tracking-[0.2em] backdrop-blur-sm"
          >
            SKRIPSI & DATA ANALYSIS
          </motion.div>
          
          {/* Heading - Lebih Clean */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-[#172449] tracking-tight">
            Data skripsi berantakan? <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#172449] to-[#61D296]">
              Kami bantu ubah jadi analisis siap sidang
            </span>
          </h1>
          
          {/* Subheading */}
          <p className="text-base md:text-lg text-slate-600 mb-10 max-w-2xl mx-auto font-normal leading-relaxed">
            Harga sesuai budget mahasiswa. Cleaning, analisis statistik, visualisasi, dan penjelasan. Langsung chat WA, nego harga, dan dapat hasil dalam 3–7 hari.
          </p>
          
          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/6285189345001" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gradient-to-r from-[#61D296] to-[#172449] text-white rounded-xl font-medium hover:shadow-xl transition-all duration-300 shadow-lg text-base"
            >
              Chat WhatsApp Sekarang
            </motion.a>
            
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#cara-kerja" 
              className="px-8 py-4 bg-white border-2 border-[#172449] text-[#172449] rounded-xl font-medium hover:bg-[#172449] hover:text-white transition-all duration-300 text-base flex items-center justify-center gap-2"
            >
              <span>Lihat Cara Kerja</span>
              <span className="text-lg">→</span>
            </motion.a>
          </div>

          {/* Tech Stack Logos - Seperti Ballpark */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <p className="text-sm text-slate-500 mb-6 font-medium">Trusted by students from top universities</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <div className="flex items-center gap-2">
                <SiPython className="text-[#3776AB] text-2xl" />
                <span className="text-sm font-medium text-slate-600">Python</span>
              </div>
              <div className="flex items-center gap-2">
                <SiR className="text-[#276DC3] text-2xl" />
                <span className="text-sm font-medium text-slate-600">R Studio</span>
              </div>
              <div className="flex items-center gap-2">
                <FaChartBar className="text-[#052FAD] text-2xl" />
                <span className="text-sm font-medium text-slate-600">SPSS</span>
              </div>
              <div className="flex items-center gap-2">
                <FaChartPie className="text-[#F2C811] text-2xl" />
                <span className="text-sm font-medium text-slate-600">Power BI</span>
              </div>
              <div className="flex items-center gap-2">
                <SiExoscale className="text-[#217346] text-2xl" />
                <span className="text-sm font-medium text-slate-600">Excel</span>
              </div>
            </div>
          </motion.div>

          {/* Stats Mini */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-8 text-center"
          >
            <div>
              <div className="text-2xl font-bold text-[#61D296]">50+</div>
              <div className="text-xs text-slate-500 font-medium">Projects Done</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#61D296]">95%</div>
              <div className="text-xs text-slate-500 font-medium">Success Rate</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#61D296]">24/7</div>
              <div className="text-xs text-slate-500 font-medium">Support</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* KENAPA HARUS YODATA - IMPROVED DESIGN */}
      <section id="layanan" className="relative z-20 max-w-6xl mx-auto py-24 px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#172449] tracking-tight mb-4">Kenapa Harus YOData?</h2>
          <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto font-normal leading-relaxed">
            Harga fleksibel sesuai budget mahasiswa, di-handle langsung oleh founder yang berpengalaman, dan hasil yang siap untuk sidang.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Data Cleaning & Visualisasi",
              desc: "Pembersihan data, visualisasi yang menarik, dan interpretasi hasil dalam bahasa yang mudah dipahami.",
              icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                </svg>
              )
            },
            {
              title: "Analisis Statistik & Interpretasi",
              desc: "Analisis statistik lengkap dengan uji hipotesis, regresi, dan interpretasi yang siap disajikan ke dosen.",
              icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              )
            },
            {
              title: "Modeling + Dashboard",
              desc: "Pembuatan model prediksi dan dashboard interaktif dengan tools profesional seperti Power BI dan Tableau.",
              icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              )
            }
          ].map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative bg-white p-8 rounded-2xl border border-slate-200/50 hover:border-[#61D296]/50 hover:shadow-xl transition-all duration-500 cursor-pointer overflow-hidden"
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#61D296]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Icon container */}
              <div className="relative w-16 h-16 rounded-xl bg-[#61D296]/10 flex items-center justify-center mb-6 group-hover:bg-[#61D296] group-hover:text-white transition-all duration-500">
                <div className="text-[#61D296] group-hover:text-white transition-colors duration-500">
                  {service.icon}
                </div>
              </div>
              
              {/* Content */}
              <h3 className="relative text-xl font-bold text-[#172449] mb-3 group-hover:text-[#61D296] transition-colors duration-500">
                {service.title}
              </h3>
              <p className="relative text-slate-600 leading-relaxed font-normal group-hover:text-slate-700 transition-colors duration-500">
                {service.desc}
              </p>
              
              {/* Arrow indicator on hover */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-2 group-hover:translate-x-0">
                <svg className="w-5 h-5 text-[#61D296]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

            {/* HOW IT WORKS - FOKUS PADA CONTOH HASIL ANALISIS */}
      <section id="cara-kerja" className="relative z-20 bg-slate-50 py-24 px-6 mt-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#172449] tracking-tight mb-4">Begini Cara Kerjanya</h2>
          <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto font-normal leading-relaxed">
            Proses sederhana yang memastikan hasil yang sesuai dengan kebutuhan Anda
          </p>
        </div>

        {/* Steps Horizontal */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="flex flex-col md:flex-row items-center justify-between">
            {[
              {
                title: "Kirim data via WA",
                desc: "Kirim data dan deskripsi pekerjaan melalui WhatsApp",
                icon: <FaComment className="text-3xl text-[#61D296]" />
              },
              {
                title: "Kami bersihkan & analisis",
                desc: "Tim kami akan membersihkan data dan melakukan analisis profesional",
                icon: <FaFileExcel className="text-3xl text-[#61D296]" />
              },
              {
                title: "Dapat hasil + penjelasan",
                desc: "Anda akan menerima hasil analisis lengkap dengan penjelasan yang mudah dipahami",
                icon: <FaLightbulb className="text-3xl text-[#61D296]" />
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex-1 flex flex-col items-center mb-8 md:mb-0"
              >
                <div className="w-16 h-16 rounded-full bg-[#61D296]/10 flex items-center justify-center mb-4">
                  {step.icon}
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-[#172449] mb-2">{step.title}</div>
                  <p className="text-slate-500 text-sm font-normal">{step.desc}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block w-24 h-0.5 bg-slate-200 mt-6"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contoh Hasil Analisis - Diperbesar dan Dimaksimalkan */}
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-[#172449] mb-4">Contoh Hasil Analisis</h3>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Lihat perbedaan nyata sebelum dan sesudah menggunakan jasa YOData
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Analisis Regresi Linear",
              category: "Statistik Dasar",
              before: {
                error: "45% data tidak valid",
                issues: ["Outlier tidak terdeteksi", "Normalitas tidak terpenuhi", "Multikolinearitas tinggi"],
                visualization: "Tidak ada visualisasi"
              },
              after: {
                valid: "98% data valid",
                improvements: ["Outlier diidentifikasi dan ditangani", "Transformasi data dilakukan", "Model regresi optimal"],
                visualization: "Visualisasi interaktif dengan insight"
              },
              tools: ["SPSS", "R Studio", "Excel"]
            },
            {
              title: "Dashboard Penjualan",
              category: "Business Intelligence",
              before: {
                error: "Data tersebar di 5 file berbeda",
                issues: ["Tidak ada konsolidasi", "Update manual setiap minggu", "Tidak ada trend analysis"],
                visualization: "Chart statis di Excel"
              },
              after: {
                valid: "Database terpusat real-time",
                improvements: ["Auto-update setiap hari", "Trend analysis otomatis", "Predictive forecasting"],
                visualization: "Dashboard interaktif Power BI"
              },
              tools: ["Power BI", "SQL", "Python"]
            },
            {
              title: "Analisis Survei Kepuasan",
              category: "Research Analysis",
              before: {
                error: "30% responden tidak lengkap",
                issues: ["Skala Likert tidak konsisten", "Missing data tinggi", "Tidak ada segmentasi"],
                visualization: "Tabel biasa saja"
              },
              after: {
                valid: "100% data terproses",
                improvements: ["Imputasi missing data", "Segmentasi berdasarkan demografi", "Insight actionable"],
                visualization: "Infografis dan chart interaktif"
              },
              tools: ["SPSS", "Tableau", "R"]
            }
          ].map((example, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-[#61D296] hover:shadow-xl transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-[#172449]">{example.title}</h4>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                    {example.category}
                  </span>
                </div>

                {/* Before Section */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    <span className="text-sm font-medium text-slate-500">Sebelum</span>
                  </div>
                  <div className="bg-red-50 rounded-lg p-3 border border-red-100 mb-2">
                    <p className="text-sm text-red-700 font-medium">{example.before.error}</p>
                  </div>
                  <ul className="space-y-1">
                    {example.before.issues.map((issue, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                        <span className="text-red-400 mt-0.5">✕</span>
                        <span>{issue}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-slate-500 mt-2 italic">{example.before.visualization}</p>
                </div>

                {/* After Section */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-[#61D296]"></div>
                    <span className="text-sm font-medium text-[#61D296]">Sesudah</span>
                  </div>
                  <div className="bg-[#61D296]/5 rounded-lg p-3 border border-[#61D296]/20 mb-2">
                    <p className="text-sm text-[#61D296] font-medium">{example.after.valid}</p>
                  </div>
                  <ul className="space-y-1">
                    {example.after.improvements.map((improvement, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                        <span className="text-[#61D296] mt-0.5">✓</span>
                        <span>{improvement}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-slate-500 mt-2 italic">{example.after.visualization}</p>
                </div>

                {/* Tools Used */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {example.tools.map((tool, i) => (
                    <span key={i} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                      {tool}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a 
                  href="https://wa.me/6285189345001" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block text-center text-sm font-medium text-[#61D296] hover:text-[#172449] transition-colors"
                >
                  Konsultasi untuk proyek serupa →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Stats */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-[#61D296] mb-2">95%</div>
            <div className="text-sm text-slate-600">Data menjadi valid setelah cleaning</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#61D296] mb-2">3-7 Hari</div>
            <div className="text-sm text-slate-600">Waktu pengerjaan rata-rata</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#61D296] mb-2">2x Revisi</div>
            <div className="text-sm text-slate-600">Gratis hingga sesuai kebutuhan</div>
          </div>
        </div>
      </section>

      

            {/* COMPARISON TABLE - CLEAN DESIGN */}
      <section className="relative z-20  py-24 px-6 mt-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#172449] tracking-tight mb-4">Kenapa Lebih Baik dari Joki Data Biasa?</h2>
          <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto font-normal leading-relaxed">
            Perbandingan antara YOData dan joki data biasa yang hanya fokus pada harga murah
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Header Row */}
          <div className="grid grid-cols-3 gap-4 mb-6 pb-4 border-b-2 border-slate-200">
            <div className="col-span-1"></div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-[#172449]">YOData</h3>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-slate-400">Joki Data Biasa</h3>
            </div>
          </div>

          {/* Comparison Rows */}
          {[
            {
              feature: "Harga fleksibel sesuai budget mahasiswa",
              yodata: true,
              biasa: false
            },
            {
              feature: "Penjelasan lengkap dalam bahasa Indonesia",
              yodata: true,
              biasa: false
            },
            {
              feature: "2 kali revisi gratis",
              yodata: true,
              biasa: false
            },
            {
              feature: "Garansi hasil sesuai standar akademis",
              yodata: true,
              biasa: false
            },
            {
              feature: "Panduan menjelaskan ke dosen",
              yodata: true,
              biasa: false
            },
            {
              feature: "Founder handle langsung, responsif 24/7",
              yodata: true,
              biasa: false
            },
            {
              feature: "Hasil akurat dan profesional",
              yodata: true,
              biasa: false
            },
            {
              feature: "Visualisasi data interaktif",
              yodata: true,
              biasa: false
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`grid grid-cols-3 gap-4 py-4 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'} rounded-lg hover:bg-slate-100/50 transition-colors duration-300`}
            >
              <div className="col-span-1 flex items-center">
                <span className="text-sm font-medium text-slate-700">{item.feature}</span>
              </div>
              <div className="flex items-center justify-center">
                {item.yodata && (
                  <svg className="w-6 h-6 text-[#61D296]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <div className="flex items-center justify-center">
                {!item.biasa && (
                  <svg className="w-6 h-6 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative z-20 bg-slate-50 py-24 px-6 mt-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#172449] tracking-tight mb-4">Pertanyaan Umum</h2>
          <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto font-normal leading-relaxed">
            Jawaban untuk pertanyaan yang sering diajukan oleh mahasiswa
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqItems.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="mb-4 border border-slate-200 rounded-xl overflow-hidden"
            >
              <button 
                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                className="w-full flex justify-between items-center p-5 text-left"
              >
                <h3 className="text-lg font-medium text-[#172449]">{faq.question}</h3>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${activeFaq === index ? 'bg-[#61D296] text-white' : 'bg-slate-200'}`}>
                  {activeFaq === index ? '−' : '+'}
                </div>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ${activeFaq === index ? 'max-h-96' : 'max-h-0'}`}
              >
                <div className="p-5 pt-0 border-t border-slate-200">
                  <p className="text-slate-600">{faq.answer}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

            {/* TENTANG YODATA - PROFESIONAL & EMPATIK */}
      <section id="tentang" className="relative z-20 max-w-4xl mx-auto py-24 px-6">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-[#61D296]/10 border border-[#61D296]/20 text-[#172449] text-xs font-medium uppercase tracking-[0.2em] backdrop-blur-sm">
            ABOUT US
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-[#172449] mb-6">Lebih Dari Sekadar Jasa Olah Data</h2>
          
          <p className="text-base md:text-lg text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto">
            YOData lahir dari pemahaman mendalam tentang tantangan akademis di Indonesia. 
            Kami menggabungkan keahlian teknis data science modern dengan pemahaman konteks skripsi lokal, 
            memastikan hasil analisis tidak hanya benar secara statistik, tapi juga mudah dipertanggungjawabkan di depan dosen penguji.
          </p>
          
          {/* Poin Keunggulan Teknis */}
          <div className="grid md:grid-cols-2 gap-6 mt-12 text-left">
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-[#172449] mb-2 flex items-center gap-2">
                <span className="text-[#61D296]">✓</span> Tech-Savvy Approach
              </h3>
              <p className="text-sm text-slate-600">
                Menggunakan teknologi terkini (Python, AI, Automation) untuk mempercepat proses cleaning dan analisis yang biasanya memakan waktu berminggu-minggu.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-[#172449] mb-2 flex items-center gap-2">
                <span className="text-[#61D296]">✓</span> Academic Context
              </h3>
              <p className="text-sm text-slate-600">
                Kami paham bahasa akademik. Hasil tidak sekadar angka, tapi disertai narasi interpretasi yang siap masuk ke Bab 4 & 5 tanpa perlu edit besar.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-[#172449] mb-2 flex items-center gap-2">
                <span className="text-[#61D296]">✓</span> Privasi & Keamanan
              </h3>
              <p className="text-sm text-slate-600">
                Data penelitian Anda adalah aset berharga. Kami menjamin kerahasiaan penuh dan tidak akan pernah menyebarluaskan data klien.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-[#172449] mb-2 flex items-center gap-2">
                <span className="text-[#61D296]">✓</span> Revisi Hingga Puas
              </h3>
              <p className="text-sm text-slate-600">
                Kami berdiri di belakang hasil kami. Gratis konsultasi dan revisi hingga hasil analisis sesuai dengan ekspektasi dan tuntutan dosen pembimbing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative z-20 bg-gradient-to-br from-[#172449] to-[#0d152b] py-24 px-6 text-center text-white rounded-t-3xl">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Perlu Bantuan Pengolahan dan Analisis Data Skripsi?</h2>
          <p className="text-lg text-slate-300 mb-8 max-w-xl mx-auto">
            Dapatkan hasil analisis yang siap sidang dalam 3-7 hari kerja. Harga fleksibel sesuai budget mahasiswa.
          </p>
          <a href="https://wa.me/6285189345001" target="_blank" rel="noopener noreferrer" className="px-10 py-4 bg-gradient-to-r from-[#61D296] to-[#172449] text-white rounded-xl font-bold hover:shadow-2xl transition-all duration-300 shadow-xl inline-flex items-center text-lg">
            Chat WhatsApp Sekarang – Gratis Konsultasi
            <span className="ml-2 text-2xl">→</span>
          </a>
          
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 text-sm font-medium">
            <p>© 2026 YOData Tech. Surabaya, Indonesia.</p>
            <div className="flex gap-8">
              <a href="https://instagram.com/yodata.id" className="hover:text-[#61D296] transition-all duration-300">Instagram</a>
              <a href="#" className="hover:text-[#61D296] transition-all duration-300">LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING WHATSAPP BUTTON */}
      <motion.a 
        href="https://wa.me/6285189345001" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 group"
        aria-label="Chat dengan YOData via WhatsApp"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {/* Ikon WhatsApp SVG */}
        <svg 
          className="w-9 h-9 fill-current text-white" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        
        {/* Efek Notifikasi Merah */}
        <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 border-2 border-white rounded-full animate-pulse"></span>
      </motion.a>
    </div>
  );
}