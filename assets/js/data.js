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
        badge: "Versi Game",
        thumbnail: "assets/img/tka-blox-bin.png",
        tombolLabel: "PLAY",
        url: "https://tka-arena-bin.netlify.app/",
        theme: "light"
      },
      {
        id: "tka-blox-math",
        judul: "TKA BLOX ARENA MATEMATIKA",
        subjudul: "BSKAP No. 047/H/AN/2025 • 30 Soal Matematika",
        badge: "Versi Game",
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
        id: "literasi-quest-tka-matematika",
        judul: "LiterasiQuest TKA BAHASA MATEMATIKA",
        subjudul: "Mode Petualangan & Simulasi TKA Matematika • 30 Soal",
        badge: "Mode Pemahaman",
        thumbnail: "assets/img/pemahaman-numerasi-quest.png",
        tombolLabel: "PLAY",
        url: "https://numerasi-quest.netlify.app/",
        theme: "light"
      },
      {
        id: "literasi-quest-tka-bahasa-indonesia",
        judul: "LiterasiQuest TKA BAHASA INDONESIA",
        subjudul: "Mode Petualangan & Simulasi TKA Bahasa Indonesia • 30 Soal",
        badge: "Mode Pemahaman",
        thumbnail: "assets/img/pemahaman-literasi-quest.png",
        tombolLabel: "PLAY",
        url: "https://literasi-quest.netlify.app/",
        theme: "obsidian"
      }
    ]
  }
];
