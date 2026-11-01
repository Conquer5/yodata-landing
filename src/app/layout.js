import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

const outfit = localFont({
  src: "./fonts/outfit-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-outfit",
});

export const metadata = {
  title: "YOData: Statistik, Dashboard & Machine Learning",
  description:
    "Jasa statistik SPSS, dashboard, machine learning, deep learning, NLP, automasi, dan scraping. Cleaning mulai Rp75.000; dashboard dan scraping mulai Rp150.000.",
  openGraph: {
    title: "YOData: Statistik, Dashboard & Machine Learning",
    description:
      "Dari data ke kemungkinan baru. Statistik, dashboard, model prediksi, dan automasi untuk riset, pekerjaan, dan bisnis di Indonesia.",
    locale: "id_ID",
    type: "website",
    siteName: "YOData",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script id="theme-init" dangerouslySetInnerHTML={{ __html: `
          (() => {
            let theme;
            try { theme = localStorage.getItem('yodata-theme'); } catch {}
            if (theme !== 'light' && theme !== 'dark') {
              theme = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
            }
            document.documentElement.dataset.theme = theme;
          })();
        ` }} />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>{children}</body>
    </html>
  );
}
