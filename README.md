# Donn14 — Portofolio Siswa RPL

Portofolio pribadi Donn14, dibuat dengan React, TypeScript, Vite, dan Tailwind CSS. Konten profil, perjalanan, keahlian, proyek, navigasi, serta kontak dikumpulkan di `src/data.ts` agar mudah ditinjau dan diperbarui.

## Instalasi dan menjalankan

```bash
npm install
npm run dev
```

## Pemeriksaan produksi

```bash
npm run lint
npm run build
npm run preview
```

`lint` menjalankan pemeriksaan TypeScript; `build` memeriksa tipe lalu membuat berkas produksi Vite.

## Cara memahami kode

- `src/data.ts`: sumber konten portfolio dan metadata proyek.
- `src/App.tsx`: komponen halaman, navigasi, filter proyek, detail proyek, dan toggle tema.
- `src/index.css`: warna, tata letak, serta breakpoint responsif.
- `src/main.tsx`: titik masuk React.

Filter proyek memakai daftar teknologi di `data.ts`; memilih kartu proyek membuka dialog detail. Toggle tema menyimpan pilihan di browser.

## Responsif

Layout memiliki breakpoint ponsel pada 680px dan 380px, serta tablet pada 900px. Tampilan telah diperiksa pada lebar 375px, tablet (768px), dan desktop (1440px).

## Screenshot dan demo

![Screenshot portofolio Donn14](./docs/screenshots/donn14-portfolio.png)

Demo: belum tersedia. URL Vercel yang sebelumnya tercantum mengembalikan HTTP 404 (`DEPLOYMENT_NOT_FOUND`), sehingga tautan tersebut dihapus agar tidak mengarah ke deployment yang mati. Setelah proyek di-deploy ke Vercel, tambahkan URL deployment aktif di bagian ini.

## Deploy

Impor repository ini ke Vercel atau Netlify. Gunakan build command `npm run build` dan output directory `dist`.

## Alur Git untuk tugas

Buat satu branch untuk setiap fitur, lalu ajukan Pull Request ke `main`. Jangan force push ke `main`. Tulis pesan commit dalam bahasa Indonesia, misalnya `tambah filter proyek` atau `rapikan tampilan ponsel`.

## Aset

Foto profil dan gambar utama Jastip menggunakan format WebP; setiap gambar berukuran kurang dari 300 KB.
