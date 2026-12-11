// Data & hitungan Komalima. Murni (tanpa DOM) supaya bisa dites di Node.
const K = (() => {
  const KEY = 'komalima:v1';
  const TARIF_PPH = 0.005;
  const BATAS_OMZET = 4_800_000_000;
  const KATEGORI = {
    masuk: ['Penjualan', 'Pelunasan utang', 'Modal masuk', 'Lainnya'],
    keluar: ['Beli stok', 'Operasional', 'Gaji', 'Sewa', 'Ambil pribadi', 'Lainnya'],
  };
  const JENIS = {
    kopi: 'Kedai kopi & kuliner',
    seller: 'Seller online',
    thrift: 'Thrift & preloved',
    warung: 'Warung & kelontong',
    minimarket: 'Minimarket',
  };

  const kosong = () => ({
    profil: null,
    fitur: { stok: true, hpp: true, pajak: true, kredit: false, utang: false },
    tema: 'terang',
    akun: ['Tunai', 'QRIS', 'Transfer'],
    barang: [],
    trx: [],
    setor: {},
  });

  const pad = (n) => String(n).padStart(2, '0');
  const tglLokal = (d = new Date()) =>
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const ym = (tgl) => tgl.slice(0, 7);

  function muat(storage) {
    try {
      const d = JSON.parse(storage.getItem(KEY));
      return d ? { ...kosong(), ...d, fitur: { ...kosong().fitur, ...d.fitur } } : kosong();
    } catch {
      return kosong();
    }
  }
  const simpan = (storage, d) => storage.setItem(KEY, JSON.stringify(d));

  const cari = (d, bid) => d.barang.find((b) => b.id === bid);
  const pakaiResep = (d, b) => d.fitur.hpp && b.resep && b.resep.length > 0;
  // Modal per unit: barang biasa pakai modal sendiri, menu pakai jumlah bahan resep.
  const modalUnit = (d, b) =>
    pakaiResep(d, b) ? b.resep.reduce((s, r) => s + (cari(d, r.id)?.modal || 0) * r.qty, 0) : b.modal;

  // Hitung perubahan stok sebuah transaksi tanpa mengubah apa pun.
  function gerakStok(d, t) {
    const jual = t.tipe === 'masuk' && t.kategori === 'Penjualan';
    const beli = t.tipe === 'keluar' && t.kategori === 'Beli stok';
    const mut = [];
    let hpp = 0;
    for (const it of t.items || []) {
      const b = cari(d, it.id);
      if (!b) return { error: 'Barang tidak ditemukan' };
      if (beli) mut.push({ id: b.id, d: it.qty });
      else if (jual && pakaiResep(d, b)) {
        for (const r of b.resep) {
          const bahan = cari(d, r.id);
          if (!bahan) return { error: `Bahan resep ${b.nama} tidak ditemukan` };
          mut.push({ id: bahan.id, d: -r.qty * it.qty });
          hpp += bahan.modal * r.qty * it.qty;
        }
      } else if (jual) {
        mut.push({ id: b.id, d: -it.qty });
        hpp += b.modal * it.qty;
      }
    }
    // Gabungkan per barang lalu cek tidak ada stok yang jadi minus.
    const total = {};
    for (const m of mut) total[m.id] = (total[m.id] || 0) + m.d;
    for (const [bid, delta] of Object.entries(total)) {
      const b = cari(d, bid);
      const sisa = b.stok + delta;
      if (sisa < -1e-9) return { error: `Stok ${b.nama} tidak cukup (sisa ${bulat(b.stok)} ${b.satuan})` };
    }
    return { mut: Object.entries(total).map(([bid, delta]) => ({ id: bid, d: delta })), hpp: Math.round(hpp) };
  }

  const bulat = (n) => Math.round(n * 1000) / 1000;

  // Simpan transaksi baru. Mengembalikan pesan error (string) atau null.
  function tambahTrx(d, input) {
    const t = { id: id(), tgl: tglLokal(), catatan: '', items: [], ...input };
    t.nominal = Math.round(Number(t.nominal));
    if (!(t.nominal > 0)) return 'Nominal harus lebih dari 0';
    if (!KATEGORI[t.tipe]?.includes(t.kategori)) return 'Kategori tidak dikenal';
    if (!t.metode) return 'Pilih cara bayar';
    const g = d.fitur.stok ? gerakStok(d, t) : { mut: [], hpp: 0 };
    if (g.error) return g.error;
    // Beli stok memperbarui modal dengan rata-rata tertimbang.
    if (t.kategori === 'Beli stok' && d.fitur.stok) {
      for (const it of t.items) {
        const b = cari(d, it.id);
        const lama = Math.max(b.stok, 0);
        b.modal = Math.round((lama * b.modal + it.qty * it.harga) / (lama + it.qty));
      }
    }
    for (const m of g.mut) {
      const b = cari(d, m.id);
      b.stok = bulat(b.stok + m.d);
    }
    t.mut = g.mut;
    t.hpp = g.hpp;
    d.trx.push(t);
    return null;
  }

  function hapusTrx(d, tid) {
    const i = d.trx.findIndex((t) => t.id === tid);
    if (i < 0) return;
    for (const m of d.trx[i].mut || []) {
      const b = cari(d, m.id);
      if (b) b.stok = bulat(b.stok - m.d);
    }
    d.trx.splice(i, 1);
  }

  // ---- Ringkasan ----
  function saldoPerAkun(d) {
    const s = Object.fromEntries(d.akun.map((a) => [a, 0]));
    for (const t of d.trx) {
      if (t.metode === 'Utang') continue;
      s[t.metode] = (s[t.metode] || 0) + (t.tipe === 'masuk' ? t.nominal : -t.nominal);
    }
    return s;
  }
  const saldoTotal = (d) => Object.values(saldoPerAkun(d)).reduce((a, b) => a + b, 0);

  function piutang(d) {
    let n = 0;
    for (const t of d.trx) {
      if (t.tipe === 'masuk' && t.kategori === 'Penjualan' && t.metode === 'Utang') n += t.nominal;
      if (t.tipe === 'masuk' && t.kategori === 'Pelunasan utang') n -= t.nominal;
    }
    return Math.max(n, 0);
  }

  function ringkasHari(d, hari) {
    const r = { masuk: 0, keluar: 0, jumlah: 0 };
    for (const t of d.trx) {
      if (!t.tgl.startsWith(hari) || t.metode === 'Utang') continue;
      r[t.tipe] += t.nominal;
      r.jumlah++;
    }
    return r;
  }

  function arusHarian(d, hariAkhir, n = 7) {
    const out = [];
    const akhir = new Date(hariAkhir + 'T12:00');
    for (let i = n - 1; i >= 0; i--) {
      const x = new Date(akhir);
      x.setDate(akhir.getDate() - i);
      const key = tglLokal(x).slice(0, 10);
      out.push({ tgl: key, ...ringkasHari(d, key) });
    }
    return out;
  }

  // Laba rugi satu bulan (basis akrual sederhana: penjualan diakui saat dicatat, termasuk yang diutang).
  function labaRugi(d, bulan) {
    const r = { pendapatanPer: {}, pendapatan: 0, hpp: 0, biayaPer: {}, biaya: 0 };
    for (const t of d.trx) {
      if (ym(t.tgl) !== bulan) continue;
      if (t.tipe === 'masuk' && t.kategori === 'Penjualan') {
        r.pendapatanPer[t.metode] = (r.pendapatanPer[t.metode] || 0) + t.nominal;
        r.pendapatan += t.nominal;
        r.hpp += t.hpp || 0;
      } else if (t.tipe === 'keluar' && t.kategori === 'Beli stok') {
        // Tanpa barang tercatat (fitur stok mati), belanja stok langsung dianggap modal barang terjual.
        if (!(t.items && t.items.length && t.mut && t.mut.length)) r.hpp += t.nominal;
      } else if (t.tipe === 'keluar' && t.kategori !== 'Ambil pribadi') {
        r.biayaPer[t.kategori] = (r.biayaPer[t.kategori] || 0) + t.nominal;
        r.biaya += t.nominal;
      }
    }
    r.labaKotor = r.pendapatan - r.hpp;
    r.laba = r.labaKotor - r.biaya;
    r.margin = r.pendapatan ? r.laba / r.pendapatan : 0;
    r.marginKotor = r.pendapatan ? r.labaKotor / r.pendapatan : 0;
    return r;
  }

  // Laba sampai tanggal tertentu dalam bulan (untuk perbandingan "1–10 Des vs 1–10 Nov").
  function labaSampai(d, hari) {
    const potong = { ...d, trx: d.trx.filter((t) => t.tgl.slice(0, 10) <= hari) };
    return labaRugi(potong, hari.slice(0, 7));
  }

  const pph = (omzet) => Math.round(omzet * TARIF_PPH);
  const omzetBulan = (d, bulan) => labaRugi(d, bulan).pendapatan;
  function omzetTahun(d, tahun, sampaiBulan = '12') {
    let n = 0;
    for (let m = 1; m <= Number(sampaiBulan); m++) n += omzetBulan(d, `${tahun}-${pad(m)}`);
    return n;
  }

  function geserBulan(bulan, delta) {
    const [y, m] = bulan.split('-').map(Number);
    const x = new Date(y, m - 1 + delta, 1);
    return `${x.getFullYear()}-${pad(x.getMonth() + 1)}`;
  }

  const statusStok = (b) => (b.stok <= 0 ? 'habis' : b.stok < b.min ? 'tipis' : 'aman');

  return {
    KEY, KATEGORI, JENIS, TARIF_PPH, BATAS_OMZET,
    kosong, muat, simpan, id, tglLokal, ym, pad, cari, modalUnit, pakaiResep,
    tambahTrx, hapusTrx, saldoPerAkun, saldoTotal, piutang, ringkasHari, arusHarian,
    labaRugi, labaSampai, pph, omzetBulan, omzetTahun, geserBulan, statusStok,
  };
})();

if (typeof module !== 'undefined') module.exports = K;
