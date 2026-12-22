/**
 * KONFIGURASI MODULAR GARASI PROMT DAN WEB APP
 * Kode akses default: "GARASI2026" (SHA-256 disimpan di ACCESS_CONFIG.codeHash).
 * Ganti codeHash sesuai kode admin baru sebelum deploy.
 */
const ACCESS_CONFIG = {
  storageKey: "garasi_access_granted_v1",
  codeHash: "7b7c6e0b71323407b8b560e3542a1579e3eb07cef514d4d090b7a26513f406d1",
  adminPhone: "6285851530878",
  waMessageTemplate: [
    "Halo Admin Garasi Promt dan Web App, saya ingin request kode akses untuk membuka kunci katalog/web app.",
    "- Kategori / Menu: Latihan Soal Versi Game / Mode Pemahaman",
    "- Keperluan: Akses latihan soal",
    "- Catatan: Terima kasih."
  ].join("\n")
};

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
        url: "https://tka-arena-bin.netlify.app/"
      },
      {
        id: "tka-blox-math",
        judul: "TKA BLOX ARENA MATEMATIKA",
        subjudul: "BSKAP No. 047/H/AN/2025 • 30 Soal Matematika",
        badge: "Versi Game",
        thumbnail: "assets/img/tka-blox-math.png",
        tombolLabel: "PLAY",
        url: "https://tka-arena-math.netlify.app"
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
        url: "https://numerasi-quest.netlify.app/"
      },
      {
        id: "literasi-quest-tka-bahasa-indonesia",
        judul: "LiterasiQuest TKA BAHASA INDONESIA",
        subjudul: "Mode Petualangan & Simulasi TKA Bahasa Indonesia • 30 Soal",
        badge: "Mode Pemahaman",
        thumbnail: "assets/img/pemahaman-literasi-quest.png",
        tombolLabel: "PLAY",
        url: "https://literasi-quest.netlify.app/"
      }
    ]
  }
];
