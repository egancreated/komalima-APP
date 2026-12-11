// Jalankan: node web/tests/store.test.js
const assert = require('node:assert/strict');
const K = require('../js/store.js');

const d = K.kosong();
d.barang.push(
  { id: 'susu', nama: 'Susu UHT', satuan: 'L', stok: 10, min: 5, modal: 18000, jual: 0 },
  { id: 'kopi', nama: 'Biji kopi', satuan: 'kg', stok: 1, min: 1, modal: 250000, jual: 0 },
  { id: 'eskopi', nama: 'Es kopi susu', satuan: 'cup', stok: 0, min: 0, modal: 0, jual: 22000,
    resep: [{ id: 'susu', qty: 0.15 }, { id: 'kopi', qty: 0.018 }] },
);

// Jual 10 es kopi: stok bahan berkurang, HPP dari resep.
assert.equal(K.tambahTrx(d, { tipe: 'masuk', kategori: 'Penjualan', metode: 'QRIS', nominal: 220000,
  tgl: '2026-12-10T10:00', items: [{ id: 'eskopi', qty: 10, harga: 22000 }] }), null);
assert.equal(K.cari(d, 'susu').stok, 8.5);
assert.equal(K.cari(d, 'kopi').stok, 0.82);
assert.equal(d.trx[0].hpp, 10 * (0.15 * 18000 + 0.018 * 250000)); // 72.000

// Stok tidak cukup ditolak dan tidak mengubah apa pun.
const err = K.tambahTrx(d, { tipe: 'masuk', kategori: 'Penjualan', metode: 'Tunai', nominal: 1,
  tgl: '2026-12-10T11:00', items: [{ id: 'eskopi', qty: 100, harga: 22000 }] });
assert.match(err, /tidak cukup/);
assert.equal(d.trx.length, 1);
assert.equal(K.cari(d, 'susu').stok, 8.5);

// Beli stok: stok naik, modal jadi rata-rata tertimbang.
assert.equal(K.tambahTrx(d, { tipe: 'keluar', kategori: 'Beli stok', metode: 'Transfer', nominal: 200000,
  tgl: '2026-12-10T12:00', items: [{ id: 'susu', qty: 10, harga: 20000 }] }), null);
assert.equal(K.cari(d, 'susu').stok, 18.5);
assert.equal(K.cari(d, 'susu').modal, Math.round((8.5 * 18000 + 10 * 20000) / 18.5));

// Biaya operasional & laba rugi.
K.tambahTrx(d, { tipe: 'keluar', kategori: 'Sewa', metode: 'Transfer', nominal: 50000, tgl: '2026-12-10T13:00' });
K.tambahTrx(d, { tipe: 'keluar', kategori: 'Ambil pribadi', metode: 'QRIS', nominal: 30000, tgl: '2026-12-10T14:00' });
const lr = K.labaRugi(d, '2026-12');
assert.equal(lr.pendapatan, 220000);
assert.equal(lr.hpp, 72000);       // beli stok dengan barang tidak dihitung sebagai biaya
assert.equal(lr.biaya, 50000);      // ambil pribadi bukan biaya
assert.equal(lr.laba, 98000);

// Saldo per akun.
const s = K.saldoPerAkun(d);
assert.equal(s.QRIS, 190000);
assert.equal(s.Transfer, -250000);

// Hapus transaksi mengembalikan stok.
K.hapusTrx(d, d.trx[0].id);
assert.equal(K.cari(d, 'susu').stok, 20);
assert.equal(K.cari(d, 'kopi').stok, 1);

// Validasi dan pajak.
assert.equal(K.tambahTrx(d, { tipe: 'masuk', kategori: 'Penjualan', metode: 'Tunai', nominal: 0 }), 'Nominal harus lebih dari 0');
assert.equal(K.pph(46380000), 231900);
assert.equal(K.geserBulan('2026-01', -1), '2025-12');

// Piutang: jual dengan utang lalu dilunasi sebagian.
d.fitur.stok = false;
K.tambahTrx(d, { tipe: 'masuk', kategori: 'Penjualan', metode: 'Utang', nominal: 100000, tgl: '2026-12-11T09:00' });
K.tambahTrx(d, { tipe: 'masuk', kategori: 'Pelunasan utang', metode: 'Tunai', nominal: 40000, tgl: '2026-12-11T10:00' });
assert.equal(K.piutang(d), 60000);
assert.equal(K.ringkasHari(d, '2026-12-11').masuk, 40000); // penjualan utang belum jadi uang masuk

console.log('Semua tes lulus');
