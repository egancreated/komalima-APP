# Arah desain Komalima

Nama "Komalima" = ",5" → logo berupa kotak berisi ",5" (mengingatkan PPh final 0,5%).

- **Produk**: kas, laba rugi, stok, dan rekap pajak untuk berbagai UMKM: kedai kopi, seller online, thrift, warung/toko kelontong (warung madura), minimarket.
- **Karakter**: tenang, rapi, jujur soal angka.
- **Momen**: (1) laba ditampilkan sebagai struk dengan tepi sobek, (2) grafik arus kas / laba.
- **Signature**: tepi zigzag struk, hanya di kartu laba dan laporan laba rugi.

## Dua versi (variabel FigCraft "Komalima", 2 mode)
| Token | Terang | Gelap |
|---|---|---|
| bg | #F5F7F8 | #0F1316 |
| card | #E2E8EB | #1A2024 |
| line | #BFC8CD | #2F393F |
| muted | #9BA7AD | #5F6C73 |
| text-2 | #677379 | #9BA7AD |
| ink (teks utama) | #2E3A40 | #E8EDEF |
| hero | #677379 | #E2E8EB |
| moment | #BFC8CD | #2A3338 |
| accent (tombol) | #2E3A40 | #E8EDEF |
| radius tile / kontrol | 20 / 12 | 20 / 12 |
| border | 1 px tak terlihat | 1 px |
| bayangan | lembut 0 8 24 | tidak ada |

Daftar lengkap ada di `tokens.css` (`:root` = Terang, `[data-komalima="Gelap"]`).

Catatan kontras: #677379 di atas kartu #E2E8EB hanya ±3,9:1 (di bawah WCAG AA 4,5:1 untuk teks kecil),
jadi teks utama memakai #2E3A40 dan #677379 dipakai untuk teks kedua. #9BA7AD hanya untuk ikon/garis, tidak untuk teks.

- Font: Nunito Sans (UI) + PT Mono (angka, struk). Keduanya ada di Google Fonts.
- Ikon: Lucide, stroke 1.5. Jarak kelipatan 4 px, celah bento 12.

## Layar (masing-masing × 2 versi: Terang, Gelap)
Desktop (1440×1024):
1. Beranda (Kopi Senja, kedai kopi)
2. Stok (Warung Madura Barokah)
3. Laba rugi (Thrift by Nara)
4. Rekap pajak (Glowup Store, seller online)
5. Daftar (pilih jenis usaha)
6. Pengaturan (profil, fitur yang ditampilkan, tampilan, akun kas, tim, data)

HP (lebar 390, tinggi mengikuti isi / bisa di-scroll). Semua fitur desktop ada di versi HP:
7. Beranda: saldo, masuk/keluar, struk laba, bahan hampir habis, arus kas 7 hari, transaksi terakhir, PPh, laporan kredit
8. Catat transaksi (Minimarket Sumber Rejeki)
9. Masuk
10. Stok
11. Laba rugi
12. Rekap pajak
13. Daftar (form + pilih jenis usaha)
14. Pengaturan

## Fitur yang bisa dinyalakan/dimatikan (Pengaturan)
Buku kas (selalu aktif), Stok barang, HPP per resep, Rekap pajak 0,5%, Laporan siap kredit, Utang pelanggan, Multi kasir.

## Aturan teks
Singkat dan langsung: label 1–3 kata, angka lengkap dengan Rp, perbandingan cukup "+12% vs Rabu lalu", tanpa kalimat penjelas yang tidak perlu.
