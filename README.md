# Garasi Promt dan Web App

Landing page kurasi Web App dan Latihan Soal Interaktif dengan tata letak modern, dukungan geser kartu presisi rasio **4:5**, serta struktur modular yang mudah diperluas.

## Struktur Folder

```text
Garasi-Promt-dan-Web-App/
├── index.html                  # Halaman utama landing page
├── README.md                   # Dokumentasi struktur & cara menambah menu
└── assets/
    ├── css/
    │   └── style.css           # Styling modern, grid responsif, dan rasio kartu 4:5
    ├── js/
    │   ├── data.js             # Konfigurasi kategori & daftar kartu Web App
    │   └── app.js              # Logika carousel geser kanan/kiri & filter kategori
    └── img/
        ├── tka-blox-bin.png    # Thumbnail 4:5 TKA Blox Arena Bahasa Indonesia
        └── tka-blox-math.png   # Thumbnail 4:5 TKA Blox Arena Matematika
```

## Cara Upload ke GitHub

1. Ekstrak file ZIP ini di komputer Anda.
2. Buka repository `Garasi-Promt-dan-Web-App` di GitHub, lalu pilih **Add file > Upload files**.
3. Seret seluruh isi di dalam folder `Garasi-Promt-dan-Web-App` (`index.html`, `README.md`, dan folder `assets`) ke area upload GitHub.
4. Klik **Commit changes**.

## Cara Menambah Kategori / Menu Baru

Buka file `assets/js/data.js`, lalu tambahkan objek baru ke dalam array `KATEGORI_MENU`.
