# SnapFrame

Photobooth yang berjalan langsung di browser. Ambil foto lewat kamera atau unggah dari perangkat, pilih template dan filter, lalu unduh hasilnya sebagai JPG.

Foto diproses di perangkat pengguna dan disimpan sementara di `sessionStorage`. Aplikasi ini tidak punya akun maupun server penyimpanan foto.

## Fitur

- Kamera dengan timer 5, 7, atau 10 detik
- Unggah foto dari perangkat, maksimal 10 MB per file
- 18 template, antara lain Polaroid Stack, Film Strip, Y2K Chrome, Retro OS, dan Arcade 8-Bit
- 14 pilihan filter, antara lain B&W, Vintage, VHS Glitch, Thermal, dan Fisheye
- Komposisi gambar akhir dengan Canvas API

Unduh lintas perangkat lewat QR belum tersedia karena foto tidak dikirim ke server.

## Menjalankan di komputer sendiri

```bash
git clone https://github.com/hudasamsul/snapframe.git
cd snapframe
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) dan izinkan akses kamera.

## Perintah lain

| Perintah | Kegunaan |
| :--- | :--- |
| `npm run build` | Build produksi |
| `npm run lint` | Pemeriksaan ESLint |
| `npm run typecheck` | Pemeriksaan TypeScript |
| `npm test` | Tes template dan filter |

## Struktur

```text
src/app          Halaman: landing, photobooth, edit, result, download
src/components   Komponen per halaman
src/data         Definisi template dan filter
src/hooks        Kamera, timer, dan sesi foto
src/lib          Mesin canvas dan utilitas unduh
public/frames    Aset SVG untuk frame
```

## Teknologi

Next.js 16, React 19, TypeScript, Tailwind CSS 4, dan Framer Motion.
