"use client";

import { useEffect, useRef, useState } from "react";
import { DashboardVisual, StatisticsVisual, ModelVisual, AutomationVisual } from "./DemoVisuals";

const chapters = [
  {
    label: "Dashboard & visualisasi",
    title: <>Angkanya banyak.<br /><em>Gambarannya jelas.</em></>,
    description: "Data penjualan, operasional, atau riset yang tersebar bisa disusun menjadi dashboard. Lihat pola, bandingkan periode, dan pantau indikator yang memang kamu butuhkan.",
    detail: "Power BI · Looker Studio · Excel · Streamlit",
    Visual: DashboardVisual,
  },
  {
    label: "Analisis statistik",
    title: <>Bukan sekadar pola.<br /><em>Uji pertanyaannya.</em></>,
    description: "Ingin memahami hubungan, perbedaan, atau pengaruh dalam data? Mulai dari pertanyaan riset, pilih uji yang sesuai, periksa asumsi, lalu interpretasikan hasilnya.",
    detail: "Deskriptif · Uji hipotesis · Korelasi · Regresi",
    Visual: StatisticsVisual,
  },
  {
    label: "Machine learning & deep learning",
    title: <>Pahami hari ini.<br /><em>Modelkan berikutnya.</em></>,
    description: "Prediksi dan klasifikasi untuk tabular, citra, atau NLP. Temukan kelompok dengan unsupervised learning. Dari model sederhana hingga deep learning, transformer, dan embedding sesuai kebutuhan.",
    detail: "Tabular · Citra · Teks / NLP · Clustering",
    Visual: ModelVisual,
  },
  {
    label: "Automasi alur kerja",
    title: <>Rutinitas berulang.<br /><em>Alur yang berjalan.</em></>,
    description: "Input manual, penggabungan file, dan penyusunan laporan yang sama setiap minggu bisa dibuat menjadi alur otomatis. Aturan, validasi, dan outputnya mengikuti cara kerjamu.",
    detail: "Excel · Google Sheets · Python · Reporting",
    Visual: AutomationVisual,
  },
];

export default function ScrollStory() {
  const root = useRef(null);
  const [active, setActive] = useState(0);

  // Bab yang berada di tengah layar menjadi aktif: visualnya diputar dan bisa diinteraksi.
  useEffect(() => {
    const steps = [...root.current.querySelectorAll('.story-step')];
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(steps.indexOf(entry.target)); });
    }, { rootMargin: '-50% 0px -50% 0px' });
    steps.forEach(step => io.observe(step));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const node = root.current;
    const media = window.matchMedia("(min-width: 1100px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)");
    const steps = [...node.querySelectorAll('.story-step')];
    const panels = [...node.querySelectorAll('.story-panel')];
    let animations = [];
    let frame = 0;
    let updateScroll;
    let fontSize;

    const clear = () => {
      animations.forEach(animation => animation.cancel());
      animations = [];
      cancelAnimationFrame(frame);
      frame = 0;
      if (updateScroll) window.removeEventListener('scroll', updateScroll);
      updateScroll = undefined;
    };

    const configure = () => {
      clear();
      fontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const enabled = media.matches && fontSize <= 16 && typeof panels[0].animate === 'function';
      node.dataset.enhanced = String(enabled);
      node.dataset.scrollMode = 'static';
      if (!enabled) return;

      const inset = 84;
      const viewport = window.innerHeight;
      const distance = node.offsetHeight - viewport + inset;
      const boundaries = steps.slice(1).map(step => (step.offsetTop - viewport * .5 + inset) / distance);
      const timeline = typeof window.ViewTimeline === 'function'
        ? new window.ViewTimeline({ subject: node, axis: 'block', inset: `${inset}px 0px` })
        : null;
      const visible = { opacity: 1, transform: 'translateY(0px) scale(1)' };
      const before = { opacity: 0, transform: 'translateY(28px) scale(.97)' };
      const after = { opacity: 0, transform: 'translateY(-28px) scale(1.02)' };

      panels.forEach((panel, i) => {
        const keyframes = [{ offset: 0, ...(i === 0 ? visible : before) }];
        if (i > 0) keyframes.push(
          { offset: Math.max(0, boundaries[i - 1] - .035), ...before },
          { offset: boundaries[i - 1] + .035, ...visible },
        );
        if (i < panels.length - 1) keyframes.push(
          { offset: boundaries[i] - .035, ...visible },
          { offset: Math.min(1, boundaries[i] + .035), ...after },
        );
        keyframes.push({ offset: 1, ...(i === panels.length - 1 ? visible : after) });
        const animation = panel.animate(keyframes, {
          duration: timeline ? 'auto' : 1000,
          fill: 'both',
          easing: 'linear',
          ...(timeline ? { timeline, rangeStart: 'contain 0%', rangeEnd: 'contain 100%' } : {}),
        });
        if (!timeline) animation.pause();
        animations.push(animation);
      });

      node.dataset.scrollMode = timeline ? 'native' : 'fallback';
      if (!timeline) {
        const update = () => {
          frame = 0;
          const progress = Math.max(0, Math.min(1, (inset - node.getBoundingClientRect().top) / distance));
          animations.forEach(animation => { animation.currentTime = progress * 1000; });
        };
        updateScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
        window.addEventListener('scroll', updateScroll, { passive: true });
        update();
      }
    };

    configure();
    const resize = new ResizeObserver(() => {
      if (fontSize !== parseFloat(getComputedStyle(document.documentElement).fontSize)) configure();
    });
    resize.observe(steps[0].querySelector('.story-copy'));
    document.fonts.ready.then(() => { if (node.isConnected) configure(); });
    media.addEventListener('change', configure);
    window.addEventListener('resize', configure);
    return () => {
      clear();
      resize.disconnect();
      media.removeEventListener('change', configure);
      window.removeEventListener('resize', configure);
    };
  }, []);

  return (
    <div className="scroll-story" ref={root}>
      <div className="story-narrative">
        {chapters.map(({ label, title, description, detail, Visual }, i) => (
          <article className="story-step" key={label}>
            <div className="story-copy"><p className="chapter-label"><span>0{i + 1}</span> {label}</p><h3>{title}</h3><p>{description}</p><p className="chapter-detail">{detail}</p></div>
            <figure className="inline-visual"><Visual active={active === i} /><figcaption>Ilustrasi layanan YOData. Bukan hasil proyek klien.</figcaption></figure>
          </article>
        ))}
      </div>
      <div className="story-animated" aria-hidden="true">
        <div className="story-sticky">
          <div className="workspace-heading"><span>Ruang kemungkinan</span><span>YOData / Studi visual</span></div>
          <div className="story-panels">
            {chapters.map(({ label, Visual }, i) => <div className="story-panel" key={label} data-active={active === i || undefined}><Visual active={active === i} decorative /><div className="panel-caption"><span>0{i + 1} / 04</span><span>{label}</span></div></div>)}
          </div>
          <p className="workspace-note">Ilustrasi layanan, bukan hasil proyek klien.</p>
        </div>
      </div>
    </div>
  );
}
