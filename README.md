# Komalima: catatan kas, laba rugi, stok, dan pajak untuk UMKM

```
aplikasi pencatatan penjualan/
├── design/
│   ├── komalima.figcraft   desain (14 layar × terang/gelap)
│   ├── tokens.css          token warna dari FigCraft
│   └── arah-desain.md      aturan desain
├── package.json            skrip build/tes (hanya untuk developer)
├── tailwind.config.js      warna & font Tailwind
├── tailwind.input.css      input build Tailwind
└── web/                    website siap deploy (HTML + CSS + JS + GSAP)
    ├── index.html
    ├── css/tailwind.css    hasil `npm run build` (jangan diedit manual)
    ├── css/tokens.css      salinan token dari design/
    ├── css/app.css
    ├── js/store.js         data & hitungan (kas, stok, laba rugi, PPh)
    ├── js/demo.js          data contoh "Kopi Senja" (6 bulan)
    ├── js/app.js           tampilan & interaksi
    └── tests/store.test.js tes hitungan
```

## Menjalankan

Cukup server statis, tanpa build:

```bash
python3 -m http.server 8767 --directory web
```

Buka http://localhost:8767, lalu pilih **Coba dulu dengan data contoh kedai kopi** atau daftar dengan usaha sendiri.

Tes hitungan:

```bash
node web/tests/store.test.js
```

## Build CSS

Kalau mengubah class Tailwind di `index.html` atau `js/*.js`, build ulang CSS-nya:

```bash
npm install
npm run build
```

Lalu naikkan angka `?v=8` di `index.html` supaya browser pengguna tidak memakai CSS lama.

## Deploy

Folder `web/` sudah jadi website statis lengkap, tanpa build di server. Pilih salah satu:

- **Netlify Drop:** buka https://app.netlify.com/drop lalu seret folder `web/`.
- **Cloudflare Pages / Vercel / Netlify (dari GitHub):** build command dikosongkan, output/publish directory `web`.
- **GitHub Pages:** publikasikan isi folder `web/`.

Sebelum upload, jalankan `npm test` dan `npm run build`.

## Fitur

- **Beranda:** saldo per akun kas, laba bulan berjalan (struk), uang masuk/keluar hari ini, arus kas 7 hari, stok hampir habis, transaksi terakhir, estimasi PPh.
- **Catat transaksi:** uang masuk/keluar, kategori, akun kas. Penjualan memotong stok, termasuk bahan lewat resep (HPP per resep). Beli stok menambah stok dan menghitung modal rata-rata.
- **Buku kas:** semua transaksi per bulan, filter masuk/keluar, hapus (stok dikembalikan), ekspor CSV.
- **Stok:** nilai stok, hampir habis/habis, filter, cari, tambah/ubah/hapus barang, menu dengan resep.
- **Laba rugi:** laporan bulanan berbentuk struk, grafik 6 bulan, "dari tiap Rp 100", ringkasan 6 bulan untuk kredit, cetak/simpan PDF.
- **Rekap pajak:** omzet per bulan per kanal, PPh 0,5%, tanda sudah setor, batas omzet Rp 4,8 M, ekspor CSV.
- **Pengaturan:** profil, nyala/matikan fitur, tema terang/gelap/sistem, akun kas, cadangan & pulihkan (JSON), hapus data.

## Batasan

- Data disimpan di **localStorage browser**, belum ada server atau akun. "Masuk" berarti memulihkan dari file cadangan. Sinkron antar perangkat butuh backend.
- Angka PPh adalah estimasi dari transaksi yang dicatat (tarif 0,5%, batas Rp 4,8 M, setor tanggal 15 bulan berikutnya), belum dicocokkan dengan aturan resmi terbaru.
- Data tiap pengguna hanya ada di browser mereka sendiri. Sarankan pengguna rutin mengunduh cadangan JSON dari Pengaturan.
