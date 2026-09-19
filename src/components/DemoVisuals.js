import {
  FiArrowRight,
  FiCheck,
  FiFileText,
  FiLayers,
  FiRefreshCw,
} from "react-icons/fi";

// Synthetic examples only; never customer or business performance claims.
export const demoSales = [
  { month: "Jan", value: 12 },
  { month: "Feb", value: 18 },
  { month: "Mar", value: 15 },
  { month: "Apr", value: 24 },
  { month: "Mei", value: 21 },
  { month: "Jun", value: 30 },
];

export function SalesPreview({ hero = false }) {
  return (
    <div className={`dashboard-preview ${hero ? "hero-dashboard" : ""}`}>
      <div className="preview-toolbar">
        <span className="preview-wordmark">
          YO<span>Data</span> / demo
        </span>
        <span className="demo-pill">Data sintetis</span>
      </div>
      <div className="dashboard-inner">
        <div className="dashboard-heading">
          <div>
            <span className="micro-label">RINGKASAN PENJUALAN</span>
            <p>Angka yang lebih bercerita.</p>
          </div>
          <span className="period">Jan – Jun</span>
        </div>
        <div className="demo-metrics">
          <div>
            <span>Total penjualan</span>
            <strong>
              Rp{demoSales.reduce((sum, row) => sum + row.value, 0)} jt
            </strong>
          </div>
          <div>
            <span>Rata-rata / bulan</span>
            <strong>Rp20 jt</strong>
          </div>
          <div>
            <span>Periode data</span>
            <strong>6 bulan</strong>
          </div>
        </div>
        <div className="chart-label">
          <span>Tren penjualan</span>
          <span>Dalam juta rupiah</span>
        </div>
        <div
          className="bar-chart"
          role="img"
          aria-label="Grafik demo penjualan sintetis: Januari 12, Februari 18, Maret 15, April 24, Mei 21, Juni 30 juta rupiah."
        >
          {demoSales.map(({ month, value }) => (
            <div className="bar-column" key={month}>
              <span className="bar-value">{value}</span>
              <div
                className="bar"
                style={{ height: `${(value / 30) * 100}%` }}
              />
              <span className="bar-month">{month}</span>
            </div>
          ))}
        </div>
        <div className="dashboard-bottom">
          <span>
            <span className="legend-dot" /> Penjualan bulanan
          </span>
          <span>Contoh output dashboard</span>
        </div>
      </div>
    </div>
  );
}

export function CleaningPreview() {
  return (
    <div className="cleaning-preview">
      <div className="preview-toolbar">
        <span className="preview-wordmark">dataset.csv</span>
        <span className="demo-pill">Data sintetis</span>
      </div>
      <div className="cleaning-tables">
        <div>
          <span className="micro-label">SEBELUM</span>
          <div className="mini-row mini-head">
            <span>nama_produk</span>
            <span>kategori</span>
          </div>
          <div className="mini-row">
            <span> kopi susu </span>
            <span>MINUMAN</span>
          </div>
          <div className="mini-row flagged">
            <span>kopi susu</span>
            <span>Minuman</span>
          </div>
          <div className="mini-row">
            <span>roti</span>
            <span className="missing">kosong</span>
          </div>
        </div>
        <div className="cleaning-arrow">
          <FiArrowRight aria-hidden="true" />
        </div>
        <div>
          <span className="micro-label green-text">SESUDAH</span>
          <div className="mini-row mini-head">
            <span>nama_produk</span>
            <span>kategori</span>
          </div>
          <div className="mini-row">
            <span>Kopi Susu</span>
            <span>Minuman</span>
          </div>
          <div className="mini-row">
            <span>Roti</span>
            <span className="missing">Perlu cek</span>
          </div>
          <div className="clean-status">
            <FiCheck aria-hidden="true" /> Format konsisten
          </div>
        </div>
      </div>
      <p className="preview-caption">
        Duplikat diperiksa. Nilai kosong ditandai untuk ditinjau.
      </p>
    </div>
  );
}

export function WorkflowPreview({ collection = false }) {
  const steps = collection
    ? [
        [FiFileText, "Sumber demo"],
        [FiLayers, "Ekstraksi"],
        [FiCheck, "Dataset CSV"],
      ]
    : [
        [FiFileText, "File bulanan"],
        [FiRefreshCw, "Proses data"],
        [FiCheck, "Laporan rekap"],
      ];
  return (
    <div className="workflow-preview">
      <span className="micro-label">
        {collection ? "CONTOH ALUR PENGUMPULAN DATA" : "CONTOH ALUR REPORTING"}
      </span>
      <div className="workflow-nodes">
        {steps.map(([Icon, label], index) => (
          <div className="workflow-node" key={label}>
            <span className="workflow-icon">
              <Icon aria-hidden="true" />
            </span>
            <span>{label}</span>
            {index < 2 && (
              <FiArrowRight className="workflow-arrow" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
      <span className="demo-pill">Simulasi dengan data sintetis</span>
    </div>
  );
}
