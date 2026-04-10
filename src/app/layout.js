import { Inter, Outfit } from "next/font/google";
import "./globals.css";

// Font utama yang lebih elegan dan modern
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Font alternatif untuk elemen tech
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata = {
  title: "YOData - Data Science & Automation Solutions",
  description: "Professional data science, statistics, and tech automation consulting by Rafly",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className={`${inter.variable} ${outfit.variable} min-h-full flex flex-col bg-white text-slate-900 font-[var(--font-inter)]`}>
        {children}
      </body>
    </html>
  );
}