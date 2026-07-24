// data/team.ts

export interface TeamMember {
    nim: string;
    name: string;
    major: string;
    university: string;
    position:
    | "Ketua / Kordes"
    | "Sekretaris"
    | "Bendahara"
    | "Acara"
    | "Humas"
    | "PDD"
    | "Perkap";
    image: string;
}

export const team: TeamMember[] = [
    // ==========================
    // KETUA / KORDES
    // ==========================
    {
        nim: "202410370110505",
        name: "GYFANDI MECCA FIRSTSON CUSY",
        major: "Informatika",
        university: "Universitas Muhammadiyah Malang",
        position: "Ketua / Kordes",
        image: "/assets/team/gyfandi.png",
    },

    // ==========================
    // SEKRETARIS
    // ==========================
    {
        nim: "2302010248",
        name: "Evi Hikmahwati",
        major: "Manajemen",
        university: "Universitas Muhammadiyah Purwokerto",
        position: "Sekretaris",
        image: "/assets/team/evi.png",
    },

    // ==========================
    // BENDAHARA
    // ==========================
    {
        nim: "23690104010",
        name: "Rina Puspita Sari",
        major: "Pendidikan Bahasa Inggris",
        university: "Universitas Muhammadiyah Bone",
        position: "Bendahara",
        image: "/assets/team/rina.png",
    },

    // ==========================
    // ACARA
    // ==========================
    {
        nim: "230208144",
        name: "Rustandi",
        major: "Ilmu Komunikasi",
        university: "Universitas Muhammadiyah Bandung",
        position: "Acara",
        image: "/assets/team/rustandi.png",
    },
    {
        nim: "202305015",
        name: "Aulia Hida Syahida Mahmud",
        major: "Farmasi",
        university: "Universitas Muhammadiyah Gombong",
        position: "Acara",
        image: "/assets/team/aulia.png",
    },
    {
        nim: "B300249046",
        name: "Yuliasari Rahma Wigatiningtyas",
        major: "Ekonomi Pembangunan",
        university: "Universitas Muhammadiyah Surakarta",
        position: "Acara",
        image: "/assets/team/yuliasari.png",
    },

    // ==========================
    // HUMAS
    // ==========================
    {
        nim: "202302060042",
        name: "Katrienna Umrota Arafah",
        major: "Farmasi",
        university: "Universitas Muhammadiyah Pekajangan Pekalongan",
        position: "Humas",
        image: "/assets/team/katrienna.png",
    },
    {
        nim: "C100230099",
        name: "Muhammad Daffa Putra Zaman",
        major: "Hukum",
        university: "Universitas Muhammadiyah Surakarta",
        position: "Humas",
        image: "/assets/team/daffa.png",
    },

    // ==========================
    // PDD
    // ==========================
    {
        nim: "23690109181",
        name: "Martita Dewi",
        major: "Pendidikan Kepelatihan Olahraga",
        university: "Universitas Muhammadiyah Bone",
        position: "PDD",
        image: "/assets/team/martita.png",
    },
    {
        nim: "202410490110028",
        name: "Haura Annisa Zahra",
        major: "Fisioterapi",
        university: "Universitas Muhammadiyah Malang",
        position: "PDD",
        image: "/assets/team/haura.png",
    },
    {
        nim: "23430112",
        name: "Isnania Dewi Anggraini",
        major: "Ilmu Komputer",
        university: "Universitas Muhammadiyah Metro",
        position: "PDD",
        image: "/assets/team/isnania.png",
    },

    // ==========================
    // PERKAP
    // ==========================
    {
        nim: "231530281002",
        name: "Iskandar Maley",
        major: "PGSD",
        university: "STKIP Muhammadiyah Kalabahi Alor",
        position: "Perkap",
        image: "/assets/team/iskandar.png",
    },
    {
        nim: "23690109136",
        name: "Ani Sapitri",
        major: "Pendidikan Kepelatihan Olahraga",
        university: "Universitas Muhammadiyah Bone",
        position: "Perkap",
        image: "/assets/team/ani.png",
    },
];