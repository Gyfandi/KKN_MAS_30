// data/location.ts

export interface MapLocation {
  id: string;
  name: string;
  type: "Posko" | "Balai Desa" | "Lokasi Program";
  description: string;
  coordinates: [number, number]; // [lat, lng]
}

export const location = {
  village: "Desa Pujon Kidul",
  district: "Kecamatan Pujon",
  regency: "Kabupaten Malang",
  province: "Provinsi Jawa Timur",
  country: "Indonesia",
  latitude: -7.8557,
  longitude: 112.4633,
  fullAddress:
    "Desa Pujon Kidul, Kecamatan Pujon, Kabupaten Malang, Provinsi Jawa Timur, Indonesia",
};

export const mapLocations: MapLocation[] = [
  {
    id: "loc1",
    name: "Posko KKN MAS Kelompok 30",
    type: "Posko",
    description:
      "Pusat koordinasi, perencanaan program kerja harian, dan sekretariat utama tim KKN Kelompok 30.",
    coordinates: [-7.8557, 112.4633],
  },
  {
    id: "loc2",
    name: "Balai Desa Pujon Kidul",
    type: "Balai Desa",
    description:
      "Tempat koordinasi formal dengan jajaran aparat pemerintah desa, sosialisasi program, dan lokasi pelaksanaan lokakarya.",
    coordinates: [-7.8545, 112.4645],
  },
  {
    id: "loc3",
    name: "Pusat UMKM Pujon Kidul",
    type: "Lokasi Program",
    description:
      "Pusat kegiatan program pendampingan MILK CRAFT (Pemanfaatan Susu Sapi Perah) dan koordinasi digitalisasi DIGIDESA.",
    coordinates: [-7.8565, 112.4620],
  },
  {
    id: "loc4",
    name: "Balai Posyandu Pujon Kidul",
    type: "Lokasi Program",
    description:
      "Lokasi pelaksanaan program kesehatan PHARMA CARE (Edukasi DAGUSIBU & Pembuatan Freshcare) serta kampanye MOVE TO HEALTH.",
    coordinates: [-7.8540, 112.4660],
  },
];