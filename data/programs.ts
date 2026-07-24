// data/programs.ts

export interface ProgramKerja {
  id: string;
  name: string;
  fullName?: string;
  category: "Program Utama" | "Program Pendukung";
  description: string;
  objectives: string[];
  outputs: string[];
  status: "Selesai" | "Berjalan" | "Direncanakan";
  cover: string;
}

export const programs: ProgramKerja[] = [
  // ==========================
  // PROGRAM UTAMA
  // ==========================
  {
    id: "utama-1",
    name: "DIGIDESA",
    fullName: "Digitalisasi Desa & Media Informasi Muhammadiyah",
    category: "Program Utama",
    description: "Program pengembangan sistem informasi desa berbasis digital yang bertujuan meningkatkan akses informasi masyarakat, mendukung publikasi kegiatan desa, serta memperkuat media informasi Muhammadiyah melalui teknologi.",
    objectives: [
      "Digitalisasi pelayanan informasi desa",
      "Media informasi masyarakat",
      "Optimalisasi teknologi informasi"
    ],
    outputs: [
      "Website Desa",
      "Profil Desa Digital",
      "Media Informasi",
      "Publikasi Digital"
    ],
    status: "Direncanakan",
    cover: "/assets/programs/digidesa.png",
  },
  {
    id: "utama-2",
    name: "MILK CRAFT",
    fullName: "Pemanfaatan Susu Sapi Perah",
    category: "Program Utama",
    description: "Program pemberdayaan masyarakat melalui pemanfaatan susu sapi perah menjadi produk bernilai tambah guna meningkatkan potensi ekonomi masyarakat.",
    objectives: [
      "Edukasi pengolahan susu",
      "Diversifikasi produk",
      "Pemberdayaan ekonomi masyarakat"
    ],
    outputs: [
      "Workshop",
      "Produk Olahan",
      "Edukasi"
    ],
    status: "Direncanakan",
    cover: "/assets/programs/milk-craft.png",
  },
  {
    id: "utama-3",
    name: "Festival Dolanan Kemerdekaan",
    category: "Program Utama",
    description: "Kegiatan pelestarian budaya melalui permainan tradisional dalam rangka memperingati Hari Kemerdekaan Indonesia.",
    objectives: [
      "Melestarikan budaya",
      "Meningkatkan kebersamaan",
      "Edukasi generasi muda"
    ],
    outputs: [
      "Festival",
      "Perlombaan",
      "Kegiatan masyarakat"
    ],
    status: "Direncanakan",
    cover: "/assets/programs/festival-dolanan.png",
  },

  // ==========================
  // PROGRAM PENDUKUNG
  // ==========================
  {
    id: "pendukung-1",
    name: "PHARMA CARE",
    fullName: "Edukasi DAGUSIBU dan Pembuatan Freshcare",
    category: "Program Pendukung",
    description: "Program edukasi penggunaan obat yang benar melalui konsep DAGUSIBU serta pelatihan pembuatan Freshcare.",
    objectives: [
      "Edukasi kesehatan",
      "Penggunaan obat yang benar",
      "Pelatihan pembuatan Freshcare"
    ],
    outputs: [
      "Workshop",
      "Edukasi",
      "Produk Freshcare"
    ],
    status: "Direncanakan",
    cover: "/assets/programs/pharma-care.png",
  },
  {
    id: "pendukung-2",
    name: "ENGLISH SPARK",
    fullName: "Speaking, Playing, and Learning Together",
    category: "Program Pendukung",
    description: "Program pembelajaran Bahasa Inggris secara interaktif melalui permainan dan aktivitas kelompok.",
    objectives: [
      "Meningkatkan kemampuan Bahasa Inggris",
      "Belajar sambil bermain",
      "Melatih komunikasi"
    ],
    outputs: [
      "Fun English Class",
      "Speaking Practice",
      "Interactive Games"
    ],
    status: "Direncanakan",
    cover: "/assets/programs/english-spark.png",
  },
  {
    id: "pendukung-3",
    name: "MOVE TO HEALTH",
    fullName: "Gerakan Aktif Menuju Desa Sehat",
    category: "Program Pendukung",
    description: "Program peningkatan kesadaran masyarakat mengenai pentingnya aktivitas fisik dan pola hidup sehat.",
    objectives: [
      "Aktivitas fisik",
      "Edukasi kesehatan",
      "Gaya hidup sehat"
    ],
    outputs: [
      "Senam Bersama",
      "Edukasi",
      "Kampanye Hidup Sehat"
    ],
    status: "Direncanakan",
    cover: "/assets/programs/move-to-health.png",
  },
  {
    id: "pendukung-4",
    name: "SYIAR CONNECT",
    fullName: "Kolaborasi Dakwah dan Digitalisasi",
    category: "Program Pendukung",
    description: "Program kolaborasi dakwah dengan pemanfaatan media digital sebagai sarana penyebaran informasi dan edukasi masyarakat.",
    objectives: [
      "Dakwah Digital",
      "Literasi Digital",
      "Media Informasi Muhammadiyah"
    ],
    outputs: [
      "Konten Digital",
      "Publikasi",
      "Media Informasi"
    ],
    status: "Direncanakan",
    cover: "/assets/programs/syiar-connect.png",
  }
];
