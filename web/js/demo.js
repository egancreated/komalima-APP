// Data contoh "Kopi Senja": 6 bulan transaksi, dibuat lewat K.tambahTrx supaya stok & laba konsisten.
function buatDemo() {
  let seed = 7;
  const acak = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const antara = (a, b) => Math.round(a + acak() * (b - a));

  const d = K.kosong();
  d.profil = { nama: 'Kopi Senja', jenis: 'kopi', kota: 'Bandung' };
  d.akun = ['Laci kasir', 'Rekening BCA', 'QRIS'];
  d.fitur = { stok: true, hpp: true, pajak: true, kredit: true, utang: false };
  const B = (id, nama, kategori, satuan, stok, min, modal, jual, resep) =>
    ({ id, nama, sku: id.toUpperCase(), kategori, satuan, stok, min, modal, jual, resep });
  d.barang = [
    B('kopi', 'Biji kopi arabika', 'Bahan', 'kg', 6, 3, 250000, 0),
    B('susu', 'Susu UHT', 'Bahan', 'L', 40, 24, 18000, 0),
    B('aren', 'Gula aren cair', 'Bahan', 'L', 8, 5, 45000, 0),
    B('cup', 'Cup 16 oz', 'Kemasan', 'pcs', 1200, 500, 900, 0),
    B('roti', 'Roti tawar tebal', 'Bahan', 'lembar', 60, 30, 3500, 0),
    B('m-aren', 'Es kopi susu aren', 'Menu', 'cup', 0, 0, 0, 22000,
      [{ id: 'kopi', qty: 0.018 }, { id: 'susu', qty: 0.15 }, { id: 'aren', qty: 0.02 }, { id: 'cup', qty: 1 }]),
    B('m-amer', 'Americano', 'Menu', 'cup', 0, 0, 0, 18000, [{ id: 'kopi', qty: 0.018 }, { id: 'cup', qty: 1 }]),
    B('m-latte', 'Cafe latte', 'Menu', 'cup', 0, 0, 0, 25000,
      [{ id: 'kopi', qty: 0.018 }, { id: 'susu', qty: 0.2 }, { id: 'cup', qty: 1 }]),
    B('m-roti', 'Roti bakar cokelat', 'Menu', 'porsi', 0, 0, 0, 20000, [{ id: 'roti', qty: 2 }]),
  ];
  const harga = { kopi: 250000, susu: 18000, aren: 45000, cup: 900, roti: 3500 };
  const target = { kopi: 12, susu: 96, aren: 20, cup: 2500, roti: 160 };
  const nama = Object.fromEntries(d.barang.map((b) => [b.id, b.nama]));

  const hariIni = new Date();
  const mulai = new Date(hariIni);
  mulai.setDate(mulai.getDate() - 182);
  const jam = (x, h, m = 0) => { const y = new Date(x); y.setHours(h, m, 0, 0); return K.tglLokal(y); };

  K.tambahTrx(d, { tipe: 'masuk', kategori: 'Modal masuk', metode: 'Rekening BCA', nominal: 25000000,
    tgl: jam(mulai, 7), catatan: 'Modal awal' });

  for (let x = new Date(mulai); x <= hariIni; x.setDate(x.getDate() + 1)) {
    const sisaHari = Math.round((hariIni - x) / 864e5);
    // Belanja stok pagi hari kalau di bawah 1,5× minimum. 3 hari terakhir susu & roti cuma dibeli sedikit supaya ada stok tipis.
    const hemat = (b) => sisaHari <= 3 && ['susu', 'roti'].includes(b.id);
    const beli = d.barang.filter((b) => harga[b.id] && b.stok < b.min * (hemat(b) ? 0.5 : 1.5));
    for (const b of beli) {
      const qty = Math.round(((hemat(b) ? b.min * 0.7 : target[b.id]) - b.stok) * 10) / 10;
      K.tambahTrx(d, { tipe: 'keluar', kategori: 'Beli stok', metode: 'QRIS', nominal: qty * harga[b.id],
        tgl: jam(x, 8), catatan: `Belanja ${nama[b.id]}`, items: [{ id: b.id, qty, harga: harga[b.id] }] });
    }
    const akhirPekan = [0, 6].includes(x.getDay());
    const tumbuh = 1 + (182 - sisaHari) / 600;
    for (const [metode, porsi, h] of [['Laci kasir', 0.4, 13], ['QRIS', 0.6, 20]]) {
      if (sisaHari === 0 && h > new Date().getHours()) continue;
      const k = (akhirPekan ? 1.35 : 1) * tumbuh * porsi;
      const items = [
        { id: 'm-aren', qty: antara(38, 52) * k }, { id: 'm-amer', qty: antara(10, 18) * k },
        { id: 'm-latte', qty: antara(14, 21) * k }, { id: 'm-roti', qty: antara(7, 12) * k },
      ].map((it) => ({ ...it, qty: Math.round(it.qty), harga: K.cari(d, it.id).jual })).filter((it) => it.qty > 0);
      // Kalau bahan habis, menu yang memakai bahan itu dibuang sampai penjualan bisa dicatat.
      let list = items;
      while (list.length) {
        const nominal = list.reduce((s, it) => s + it.qty * it.harga, 0);
        const err = K.tambahTrx(d, { tipe: 'masuk', kategori: 'Penjualan', metode, nominal, tgl: jam(x, h),
          catatan: `Penjualan harian (${metode})`, items: list });
        if (!err) break;
        const habis = d.barang.find((b) => err.includes(b.nama));
        const sisa = list.filter((it) => !K.cari(d, it.id).resep.some((r) => r.id === habis?.id));
        list = sisa.length < list.length ? sisa : list.slice(0, -1);
      }
    }
    const tgl = x.getDate();
    if (tgl === 1) K.tambahTrx(d, { tipe: 'keluar', kategori: 'Sewa', metode: 'QRIS', nominal: 4500000, tgl: jam(x, 9), catatan: 'Sewa tempat' });
    if (tgl === 5) K.tambahTrx(d, { tipe: 'keluar', kategori: 'Operasional', metode: 'QRIS', nominal: antara(800, 950) * 1000, tgl: jam(x, 10), catatan: 'Listrik & air' });
    if (x.getDay() === 6) K.tambahTrx(d, { tipe: 'keluar', kategori: 'Gaji', metode: 'Laci kasir', nominal: 2800000, tgl: jam(x, 21), catatan: 'Gaji mingguan 4 barista' });
    if (tgl === 10) K.tambahTrx(d, { tipe: 'keluar', kategori: 'Operasional', metode: 'QRIS', nominal: 1500000, tgl: jam(x, 11), catatan: 'Iklan Instagram' });
    // Pemilik mengambil uang: laci tiap Minggu sisakan 2 jt, QRIS tiap tgl 28 sisakan 10 jt.
    const saldo = K.saldoPerAkun(d);
    if (x.getDay() === 0 && saldo['Laci kasir'] > 2e6 && sisaHari > 0)
      K.tambahTrx(d, { tipe: 'keluar', kategori: 'Ambil pribadi', metode: 'Laci kasir', nominal: saldo['Laci kasir'] - 2e6, tgl: jam(x, 21), catatan: 'Setor ke pemilik' });
    if (tgl === 28 && saldo.QRIS > 10e6)
      K.tambahTrx(d, { tipe: 'keluar', kategori: 'Ambil pribadi', metode: 'QRIS', nominal: saldo.QRIS - 10e6, tgl: jam(x, 21), catatan: 'Bagi hasil pemilik' });
    if (x.getDay() === 1) K.tambahTrx(d, { tipe: 'keluar', kategori: 'Operasional', metode: 'Laci kasir', nominal: antara(110, 160) * 1000, tgl: jam(x, 9, 30), catatan: 'Es batu & galon' });
  }
  // PPh bulan-bulan lalu ditandai sudah setor tanggal 14 bulan berikutnya, kecuali bulan lalu.
  const bulanIni = K.tglLokal().slice(0, 7);
  for (let b = K.geserBulan(bulanIni, -7); b < K.geserBulan(bulanIni, -1); b = K.geserBulan(b, 1)) {
    d.setor[b] = K.geserBulan(b, 1) + '-14';
  }
  return d;
}
