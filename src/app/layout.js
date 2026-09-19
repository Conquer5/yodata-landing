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
  title: "YOData — Data Analysis, Dashboard & Automation",
  description:
    "Jasa data analysis, dashboard, dan automation di Indonesia untuk individu, peneliti, dan bisnis. Basic data cleaning mulai Rp75.000. Konsultasi via WhatsApp.",
  openGraph: {
    title: "YOData — Data Analysis, Dashboard & Automation",
    description:
      "Pengolahan data untuk riset, pekerjaan, dan bisnis di Indonesia. Basic data cleaning mulai Rp75.000.",
    locale: "id_ID",
    type: "website",
    siteName: "YOData",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${outfit.variable}`}>{children}</body>
    </html>
  );
}
