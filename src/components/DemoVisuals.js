"use client";

import { useEffect, useState } from "react";

// Synthetic sales data from public/demos/penjualan.csv, never client results.
export const demoSales = [
  { month: "Jan", value: 12 },
  { month: "Feb", value: 18 },
  { month: "Mar", value: 15 },
  { month: "Apr", value: 24 },
  { month: "Mei", value: 21 },
  { month: "Jun", value: 30 },
];

export function DataFlow({ flipped = false, origin = "DATA", left = "Pahami polanya", right = "Bangun kemungkinannya" }) {
  const id = flipped ? "flow-stroke-b" : "flow-stroke";
  return (
    <div className={`hero-flow${flipped ? " flow-flipped" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 1200 430" fill="none">
        <defs>
          <linearGradient id={id} x1="600" y1="400" x2="600" y2="20" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--accent)" stopOpacity=".08" />
            <stop offset=".5" stopColor="var(--accent)" stopOpacity=".7" />
            <stop offset="1" stopColor="var(--ink)" stopOpacity=".06" />
          </linearGradient>
        </defs>
        {Array.from({ length: 34 }, (_, i) => {
          const spread = i * 12;
          return <path key={i} pathLength="1" d={`M ${600 - spread * .25} 445 C ${600 - spread * .25} 310, ${525 - spread * .16} 300, ${240 - spread} 65 M ${600 + spread * .25} 445 C ${600 + spread * .25} 310, ${675 + spread * .16} 300, ${960 + spread} 65`} stroke={`url(#${id})`} strokeWidth={i % 6 === 0 ? 1.5 : .65} />;
        })}
        <path pathLength="1" d="M600 425V210" stroke={`url(#${id})`} strokeWidth="2" />
        {[0, 6, 12, 18, 24].map((i, k) => {
          const spread = i * 12, side = k % 2 ? 1 : -1;
          const d = `M ${600 + side * spread * .25} 445 C ${600 + side * spread * .25} 310, ${600 + side * (75 + spread * .16)} 300, ${600 + side * (360 + spread)} 65`;
          return <circle key={i} className="flow-pulse" r="2.4" style={{ offsetPath: `path("${d}")`, animationDelay: `${k * 0.9}s` }} />;
        })}
      </svg>
      <div className="flow-origin">{origin}</div>
      <span className="flow-label flow-label-left">{left}</span>
      <span className="flow-label flow-label-right">{right}</span>
    </div>
  );
}

export function HeroDataFlow() {
  return <DataFlow />;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

// Angka naik dari 0 ke target setiap kali visual aktif.
function useCountUp(target, run) {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(target);
  useEffect(() => {
    const start = performance.now();
    let raf;
    const step = now => {
      const t = !run || reduced ? 1 : Math.min(1, (now - start) / 900);
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run, reduced]);
  return value;
}

function Segmented({ options, value, onChange, decorative, label }) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map(([key, text]) => (
        <button type="button" key={key} tabIndex={decorative ? -1 : undefined} aria-pressed={value === key} onClick={() => onChange(key)}>{text}</button>
      ))}
    </div>
  );
}

const cumulative = demoSales.reduce((acc, row) => [...acc, (acc.at(-1) || 0) + row.value], []);

export function DashboardVisual({ active = true, decorative = false }) {
  const [mode, setMode] = useState("bulanan");
  const [selected, setSelected] = useState(demoSales.length - 1);
  const series = mode === "bulanan" ? demoSales.map(row => row.value) : cumulative;
  const max = Math.max(...series);
  const total = useCountUp(cumulative.at(-1), active);
  const current = demoSales[selected];
  const previous = demoSales[selected - 1];
  const change = previous ? Math.round((current.value - previous.value) / previous.value * 100) : null;
  return (
    <div className="demo-dashboard" data-active={active || undefined}>
      <div className="visual-topline"><span>Sales overview</span><Segmented label="Tampilan grafik" decorative={decorative} value={mode} onChange={setMode} options={[["bulanan", "Bulanan"], ["kumulatif", "Kumulatif"]]} /></div>
      <div className="dashboard-metrics">
        <div><span>Total penjualan</span><strong>Rp{total}<small> juta</small></strong></div>
        <div aria-live="polite"><span>Bulan dipilih</span><strong>{current.month}<small> / Rp{current.value} juta{change !== null && <em className={change >= 0 ? "up" : "down"}> {change >= 0 ? "▲" : "▼"} {Math.abs(change)}%</em>}</small></strong></div>
      </div>
      <div className="demo-bar-chart">
        {demoSales.map(({ month }, i) => (
          <button type="button" tabIndex={decorative ? -1 : undefined} className="demo-bar-column" key={month} aria-pressed={selected === i} aria-label={`${month}: Rp${demoSales[i].value} juta`} onClick={() => setSelected(i)} onPointerEnter={() => setSelected(i)}>
            <span className="demo-bar-value">{series[i]}</span>
            <span className="demo-bar" style={{ "--bar-size": active ? `${series[i] / max * 100}%` : "0%", "--i": i }} />
            <span className="demo-bar-label">{month}</span>
          </button>
        ))}
      </div>
      <div className="visual-bottomline"><span>Arahkan atau ketuk batang untuk detail</span><span>Data sintetis · juta rupiah</span></div>
    </div>
  );
}

const basePoints = [[60,158],[88,171],[109,137],[134,150],[157,106],[181,128],[211,82],[230,103],[263,63],[286,83],[313,40],[342,58]];
const weakOffsets = [40, -35, 20, -45, 30, -10, 45, -30, 5, -40, 25, -15];
const relations = {
  positif: { points: basePoints, trend: "M50 180L353 39", label: "Positif kuat", meter: .9 },
  lemah: { points: basePoints.map(([x], i) => [x, 108 + weakOffsets[i]]), trend: "M50 116L353 100", label: "Lemah", meter: .25 },
  negatif: { points: basePoints.map(([x, y]) => [x, 211 - y]), trend: "M50 31L353 172", label: "Negatif kuat", meter: .85 },
};

export function StatisticsVisual({ active = true, decorative = false }) {
  const [kind, setKind] = useState("positif");
  const [hover, setHover] = useState(null);
  const relation = relations[kind];
  const point = hover !== null ? relation.points[hover] : null;
  return (
    <div className="demo-statistics" data-active={active || undefined}>
      <div className="visual-topline"><span>Rancangan analisis</span><Segmented label="Pola hubungan" decorative={decorative} value={kind} onChange={setKind} options={[["positif", "Positif"], ["lemah", "Lemah"], ["negatif", "Negatif"]]} /></div>
      <p className="visual-title">Ada hubungan<br /><em>di antara variabelnya?</em></p>
      <svg className="scatter-plot" viewBox="0 0 400 230" fill="none" aria-hidden="true" onPointerLeave={() => setHover(null)}>
        <path d="M40 20V195H370" stroke="var(--line-strong)" />
        {point && <g className="stat-guides"><path d={`M40 ${point[1]}H${point[0]}V195`} stroke="var(--accent)" strokeDasharray="3 4" strokeOpacity=".7" /><text x="46" y={point[1] - 6}>Observasi {hover + 1}</text></g>}
        <path className="stat-trend" style={{ d: `path("${relation.trend}")` }} d={relation.trend} stroke="var(--accent)" strokeDasharray="5 7" strokeOpacity=".5" />
        {relation.points.map(([x, y], i) => (
          <circle key={i} className="stat-point" r={i % 3 === 0 ? 5 : 4} fill="var(--accent)" opacity={hover === i ? 1 : i % 3 === 0 ? 1 : .45}
            style={{ transform: `translate(${x}px, ${active ? y : 195}px) scale(${hover === i ? 1.7 : 1})`, transitionDelay: `${i * 25}ms` }}
            onPointerEnter={() => setHover(i)} />
        ))}
        <text x="190" y="222">Variabel X</text><text x="9" y="117" transform="rotate(-90 9 117)">Variabel Y</text>
      </svg>
      <div className="stat-meter"><span>Kekuatan pola</span><i><b style={{ width: `${relation.meter * 100}%` }} /></i><strong>{relation.label}</strong></div>
      <div className="analysis-tags"><span>Pilih metode</span><span>Periksa asumsi</span><span>Interpretasikan</span></div>
      <p className="visual-disclaimer">Ilustrasi hubungan, bukan hasil uji statistik.</p>
    </div>
  );
}

const modelInputs = [
  { input: "Tabular", outcome: "Prediksi", note: "Data tabel → estimasi nilai ke depan." },
  { input: "Citra", outcome: "Klasifikasi", note: "Gambar → label kategori." },
  { input: "Teks / NLP", outcome: "Clustering", note: "Kumpulan teks → kelompok topik." },
];
const inputY = [45, 105, 165], hiddenY = [35, 80, 130, 175];

export function ModelVisual({ active = true, decorative = false }) {
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (!active || manual || reduced) return;
    const timer = setInterval(() => setSelected(i => (i + 1) % modelInputs.length), 2800);
    return () => clearInterval(timer);
  }, [active, manual, reduced]);
  const pick = i => { setManual(true); setSelected(i); };
  return (
    <div className="demo-model" data-active={active || undefined}>
      <div className="visual-topline"><span>Modeling workspace</span><span>Pilih bentuk data</span></div>
      <div className="model-inputs">
        {modelInputs.map(({ input }, i) => <button type="button" key={input} tabIndex={decorative ? -1 : undefined} aria-pressed={selected === i} onClick={() => pick(i)}>{input}</button>)}
      </div>
      <div className="model-network" aria-hidden="true">
        <svg viewBox="0 0 440 210" fill="none" key={selected}>
          {inputY.map((y, i) => hiddenY.map((end, j) => (
            <path key={`${i}-${j}`} className={i === selected ? "model-path is-on" : "model-path"} d={`M45 ${y}C110 ${y},100 ${end},175 ${end}S265 ${210 - end},285 ${210 - end}S340 105,395 105`} strokeWidth={i === selected ? 1.4 : 1} style={{ animationDelay: `${j * 90}ms` }} />
          )))}
          {inputY.map((y, i) => <circle key={`in-${y}`} cx="45" cy={y} r="8" className={i === selected ? "model-in is-on" : "model-in"} />)}
          {hiddenY.map((y, j) => <circle key={`hidden-${y}`} className="model-node" cx="175" cy={y} r="6" fill="var(--accent)" style={{ animationDelay: `${300 + j * 80}ms` }} />)}
          {hiddenY.map((y, j) => <circle key={`out-${y}`} className="model-node" cx="285" cy={y} r="6" fill="var(--accent)" opacity=".65" style={{ animationDelay: `${650 + j * 80}ms` }} />)}
          <circle className="model-target" cx="395" cy="105" r="14" fill="var(--accent)" fillOpacity=".12" stroke="var(--accent)" />
          <circle cx="395" cy="105" r="5" fill="var(--accent)" />
        </svg>
      </div>
      <div className="model-outcomes">{modelInputs.map(({ outcome }, i) => <span key={outcome} data-on={selected === i || undefined}>{outcome}</span>)}</div>
      <p className="model-note" aria-live="polite">{modelInputs[selected].note}<br /><strong>Pendekatannya menyesuaikan.</strong></p>
      <p className="visual-disclaimer">Ilustrasi alur model, bukan proses inferensi langsung.</p>
    </div>
  );
}

const automationFiles = ["penjualan_jan.xlsx", "penjualan_feb.xlsx", "penjualan_mar.xlsx"];

export function AutomationVisual({ active = true, decorative = false }) {
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(4);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (!active) return;
    const delays = reduced ? [0, 0, 0, 0, 0] : [0, 500, 1300, 2000, 3200];
    const timers = (reduced ? [4] : [0, 1, 2, 3, 4]).map(n => setTimeout(() => setStage(n), delays[n]));
    return () => timers.forEach(clearTimeout);
  }, [active, run, reduced]);
  const status = ["Menunggu file", "Membaca file", "Menggabungkan", "Validasi data", "Selesai"][stage];
  return (
    <div className="demo-automation" data-stage={stage}>
      <div className="visual-topline"><span>Reporting workflow</span><span className="automation-status" aria-live="polite"><i />{status}</span></div>
      <p className="visual-title">Kerjakan sekali.<br /><em>Jalankan alurnya kembali.</em></p>
      <div className="automation-flow">
        <div className="automation-inputs">{automationFiles.map((file, i) => <span key={file} style={{ "--i": i }}>{file}</span>)}</div>
        <div className="automation-connector" aria-hidden="true"><span /><span /><span /></div>
        <div className="automation-task">
          <button type="button" className="task-symbol" tabIndex={decorative ? -1 : undefined} aria-label="Jalankan ulang alur" onClick={() => setRun(n => n + 1)}>↻</button>
          <div><strong>Validasi &amp; gabungkan</strong><span>Aturan yang konsisten</span><i className="automation-progress"><b /></i></div>
        </div>
        <div className="automation-output"><span>{stage === 4 ? "✓ " : ""}Laporan siap ditinjau</span><span>.csv / .xlsx</span></div>
      </div>
      <p className="visual-disclaimer">Simulasi alur. Klik ↻ untuk menjalankan ulang. Integrasi disesuaikan dengan proyekmu.</p>
    </div>
  );
}
