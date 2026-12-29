
## 2026-12-29 — Auto-scroll lirik
Donn14-porto, Design/UI. DEVELOPMENT_STATUS.md tidak ditemukan, status umum belum diketahui. src/components/MusicLyrics.tsx melanjutkan Ikuti lagu 2,5 detik setelah roda mouse, usapan, scroll lanjutan atau navigasi panah berhenti. Pemilihan waktu manual tetap terpisah. Perubahan lokal FunFacts.tsx, data.ts dan index.css sudah ada sebelumnya dan diperlukan untuk integrasi.
ESLint komponen dan tsc --noEmit lulus. Chrome headless 390 dan 1280 px dengan data simulasi memverifikasi baris aktif kembali ke tengah setelah digulir keluar. Berikutnya cek sinkronisasi Spotify dan gestur di HP fisik. Belum commit, push atau deploy.
