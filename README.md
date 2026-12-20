# 🎌 Shinakamana

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

Shinakamana adalah aplikasi web untuk mencari dan menjelajahi informasi anime. Aplikasi ini menyediakan katalog anime, filter pencarian, jadwal tayang, detail judul dan karakter, serta playlist yang disimpan di browser.

## ✨ Fitur

- **Beranda** — menampilkan anime yang sedang tayang dan anime populer.
- **Pencarian** — cari anime berdasarkan kata kunci dan persempit hasil dengan tipe, status, rating, rentang tanggal, genre, dan pengurutan.
- **Season** — jelajahi anime season saat ini, mendatang, atau season berdasarkan tahun.
- **Popular** — telusuri anime populer dengan filter tipe, kategori, dan rating.
- **Jadwal** — lihat anime berdasarkan hari penayangan.
- **Genre** — pilih genre dan lihat daftar anime terkait.
- **Detail anime** — baca sinopsis dan informasi, tonton trailer yang tersedia, serta jelajahi karakter, episode, dan relasi judul.
- **Detail karakter** — lihat informasi karakter, anime yang menampilkan karakter tersebut, dan pengisi suara.
- **Playlist** — simpan anime untuk dilihat kembali. Data disimpan di browser menggunakan IndexedDB dengan localStorage sebagai penyimpanan cadangan; playlist dibatasi hingga 200 item dan urutan ditentukan oleh waktu penambahan.
- **Antarmuka responsif** — navigasi dan grid menyesuaikan ukuran layar, dengan animasi dan notifikasi toast.
- **Manifest PWA** — aplikasi menyediakan web app manifest untuk metadata instalasi.

## 🧭 Halaman

| Rute              | Kegunaan                            |
| ----------------- | ----------------------------------- |
| `/`               | Beranda                             |
| `/search`         | Form pencarian anime                |
| `/search/result`  | Hasil pencarian dan filter          |
| `/season`         | Anime season saat ini dan mendatang |
| `/season/result`  | Hasil season yang dipilih           |
| `/popular`        | Daftar anime populer                |
| `/schedule`       | Jadwal anime berdasarkan hari       |
| `/genre`          | Daftar genre                        |
| `/genre/result`   | Anime berdasarkan genre             |
| `/anime/[id]`     | Detail anime                        |
| `/character/[id]` | Detail karakter                     |
| `/playlist`       | Anime yang disimpan di browser      |

## 🛠️ Teknologi

- **Next.js 15.5** dengan App Router dan **React 19.1**.
- **Tailwind CSS 4** melalui `@tailwindcss/postcss` untuk styling.
- **Motion** (`motion`, dengan `framer-motion` yang digunakan oleh komponen) untuk animasi antarmuka.
- **React Icons** untuk ikon dan **React Hot Toast** untuk notifikasi.
- **Geologica** dan **Bungee** melalui `next/font/google`.
- **Tenrai API v1** (`https://api.tenrai.org/v1`) sebagai sumber data anime dan karakter. Request API memiliki mekanisme retry; aplikasi tidak memerlukan API key atau file `.env` berdasarkan konfigurasi saat ini.
- **IndexedDB** dan **localStorage** untuk menyimpan playlist di perangkat pengguna.

## 🚀 Menjalankan Secara Lokal

### Persyaratan

- Node.js 18.18 atau lebih baru (Node.js 20 LTS disarankan).
- npm.
- Koneksi internet untuk mengambil data dari API dan memuat font Google.

### Instalasi

1. Clone repository dan masuk ke direktori project.
2. Instal dependensi:

   ```bash
   npm ci
   ```

3. Jalankan development server:

   ```bash
   npm run dev
   ```

4. Buka [http://localhost:3000](http://localhost:3000).

Tidak ada variabel environment wajib yang dikonfigurasi di project saat ini.

## 📜 Perintah

| Perintah        | Keterangan                                              |
| --------------- | ------------------------------------------------------- |
| `npm run dev`   | Menjalankan development server Next.js dengan Turbopack |
| `npm run lint`  | Menjalankan ESLint                                      |
| `npm run build` | Membuat production build dengan Turbopack               |
| `npm start`     | Menjalankan production server setelah build berhasil    |

## 📝 Catatan

- Data katalog dan detail memerlukan koneksi ke Tenrai API; ketersediaan serta kelengkapan data bergantung pada layanan tersebut.
- Playlist tersimpan di browser/perangkat pengguna, bukan akun cloud, sehingga tidak otomatis tersinkron antarperangkat atau antar-tab.
- Project ini berfokus pada anime dan karakter; tidak ada fitur katalog manga yang diimplementasikan. Endpoint rekomendasi tersedia tetapi belum ditampilkan di UI. Tautan trailer YouTube ditampilkan bila respons API menyediakan ID trailer publik yang valid.
