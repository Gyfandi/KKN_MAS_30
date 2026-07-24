import type { Metadata } from "next";
import { Sora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KKN MAS 30 — Desa Pujon Kidul 2026",
  description:
    "Website resmi KKN MAS Kelompok 30 Desa Pujon Kidul, Kecamatan Pujon, Kabupaten Malang, 2026. Menampilkan program kerja, lokasi, dan tim pelaksana.",
  keywords: [
    "KKN MAS 2026",
    "Pujon Kidul",
    "Kabupaten Malang",
    "UMM",
    "DIGIDESA",
    "MILK CRAFT",
    "Festival Dolanan Kemerdekaan",
    "PHARMA CARE",
    "ENGLISH SPARK",
    "MOVE TO HEALTH",
    "SYIAR CONNECT",
  ],
  icons: {
    icon: "/logos/logo-kkn.png",
    apple: "/logos/logo-kkn.png",
  },
  openGraph: {
    title: "KKN MAS 30 — Desa Pujon Kidul 2026",
    description:
      "Website resmi KKN MAS Kelompok 30 Desa Pujon Kidul, Kecamatan Pujon, Kabupaten Malang.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${sora.variable} ${plusJakartaSans.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-bg-dark text-slate-100 font-sans selection:bg-gold/30 selection:text-gold">
        {children}
      </body>
    </html>
  );
}
