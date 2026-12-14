/**
 * KONFIGURASI MODULAR GARASI PROMT DAN WEB APP
 * Tambahkan kategori atau item kartu baru di bawah ini tanpa mengubah kode utama.
 */
const KATEGORI_MENU = [
  {
    id: "game",
    nama: "Latihan Soal Versi Game",
    deskripsi: "Simulasi ujian interaktif bergaya arena blok dengan avatar dinamis.",
    items: [
      {
        id: "tka-blox-bin",
        judul: "TKA BLOX ARENA BAHASA INDONESIA",
        subjudul: "BSKAP No. 047/H/AN/2025 • 30 Soal SD/MI",
        badge: "Versi Game • 1:1",
        thumbnail: "assets/img/tka-blox-bin.png",
        tombolLabel: "PLAY",
        url: "https://tka-arena-bin.netlify.app/",
        theme: "light"
      },
      {
        id: "tka-blox-math",
        judul: "TKA BLOX ARENA MATEMATIKA",
        subjudul: "BSKAP No. 047/H/AN/2025 • 30 Soal Matematika",
        badge: "Versi Game • 1:1",
        thumbnail: "assets/img/tka-blox-math.png",
        tombolLabel: "PLAY",
        url: "https://tka-arena-math.netlify.app",
        theme: "obsidian"
      }
    ]
  },
  {
    id: "pemahaman",
    nama: "Latihan Soal Versi Mode Pemahaman",
    deskripsi: "Latihan bertahap dengan pembahasan konsep dan analisis langkah penyelesaian.",
    items: [
      {
        id: "pemahaman-bin",
        judul: "MODE PEMAHAMAN BAHASA INDONESIA",
        subjudul: "Bedah Teks & Pembahasan Terstruktur • Paket B",
        badge: "Mode Pemahaman • 1:1",
        thumbnail: "",
        fallbackCode: "BIN // PEMAHAMAN",
        fallbackNote: "Slot modul Mode Pemahaman Bahasa Indonesia siap dihubungkan ke URL aplikasi.",
        tombolLabel: "SEGERA HADIR",
        url: "",
        theme: "light"
      },
      {
        id: "pemahaman-math",
        judul: "MODE PEMAHAMAN MATEMATIKA",
        subjudul: "Langkah Penyelesaian & Konsep Numerasi • Paket B",
        badge: "Mode Pemahaman • 1:1",
        thumbnail: "",
        fallbackCode: "MTK // PEMAHAMAN",
        fallbackNote: "Slot modul Mode Pemahaman Matematika siap dihubungkan ke URL aplikasi.",
        tombolLabel: "SEGERA HADIR",
        url: "",
        theme: "obsidian"
      }
    ]
  }
];
