# Donn14 — Portofolio Siswa RPL

Portofolio pribadi Donn14 dibuat dengan React, TypeScript, dan Vite. Profil, narasi, navigasi, keahlian, proyek, kontak, serta teks aksesibilitas dikelola terpusat di `src/data.ts`. Pengunjung dapat memfilter proyek berdasarkan teknologi, membuka detail proyek, dan memilih tema terang atau gelap.

## Instalasi dan menjalankan

Pastikan Node.js versi 20.19+, 22.13+, atau 24+ telah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Vite akan menampilkan alamat lokal di terminal (umumnya `http://localhost:5173`).

## Pemeriksaan dan build

```bash
npm run lint
npm run build
npm run preview
```

`lint` menjalankan ESLint untuk kode React dan TypeScript. `build` menjalankan pemeriksaan tipe TypeScript sebelum membuat hasil produksi di `dist/`.

## Struktur utama

- `src/data.ts`: satu sumber konten halaman, metadata, teks aksesibilitas, tautan, dan data proyek.
- `src/App.tsx`: komponen tampilan dan interaksi halaman.
- `src/index.css`: tema, tata letak, dan breakpoint responsif.
- `public/`: gambar WebP yang dipakai halaman.

## Screenshot dan responsivitas

![Tangkapan layar portofolio Donn14](./docs/screenshots/donn14-portfolio.webp)

Tampilan diuji pada viewport ponsel 375 px, tablet 768 px, dan desktop 1440 px.

## Demo

Demo publik belum tersedia karena belum ada URL deployment aktif yang dapat dikonfirmasi. Setelah deployment berhasil, tambahkan URL aktual pada bagian ini.

## Deploy ke Vercel atau Netlify

1. Dorong branch proyek ke repository GitHub dan impor repository tersebut pada Vercel atau Netlify.
2. Pilih preset Vite (atau isi konfigurasi secara manual):
   - Build command: `npm run build`
   - Output/publish directory: `dist`
3. Pertahankan perintah instalasi default `npm install`, lalu mulai deployment.
4. Setelah deployment berhasil, buka URL hasil deployment dan pastikan halaman berfungsi. Cantumkan URL tersebut di bagian Demo di atas.

Untuk pemeriksaan lokal hasil produksi, jalankan `npm run build`, lalu `npm run preview`.
