// Tampilan Komalima. Satu halaman, rute lewat hash (#/beranda, #/stok, ...).
const S = window.localStorage;
let d = K.muat(S);
const simpan = () => K.simpan(S, d);

// ---------- util ----------
const $ = (q, el = document) => el.querySelector(q);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (n) => Math.round(n).toLocaleString('id-ID');
const rp = (n) => (n < 0 ? '-' : '') + 'Rp ' + num(Math.abs(n));
const jt = (n) => (n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' jt';
const qtyFmt = (n) => (Math.round(n * 100) / 100).toLocaleString('id-ID');
const pct = (n) => Math.round(n * 100) + '%';
const hariIni = () => K.tglLokal().slice(0, 10);
const bulanIni = () => hariIni().slice(0, 7);
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const namaBulan = (ym, pendek) => { const m = BULAN[Number(ym.slice(5)) - 1]; return (pendek ? m.slice(0, 3) : m) + ' ' + ym.slice(0, 4); };
const tglPanjang = (t) => { const x = new Date(t.slice(0, 10) + 'T12:00'); return `${['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][x.getDay()]}, ${x.getDate()} ${BULAN[x.getMonth()].slice(0, 3)} ${x.getFullYear()}`; };
const tglPendek = (t) => `${Number(t.slice(8, 10))} ${BULAN[Number(t.slice(5, 7)) - 1].slice(0, 3)}`;
const ubah = (baru, lama) => (lama ? (baru - lama) / Math.abs(lama) : null);
const ubahTeks = (u, pembanding) => (u === null ? '' : `${u >= 0 ? '+' : ''}${Math.round(u * 100)}% vs ${pembanding}`);
const inisial = (s) => s.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

const P = {
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z',
  wallet: 'M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1 M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4',
  package: 'M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z M12 22V12 M3.29 7 12 12l8.71-5 M7.5 4.27l9 5.15',
  chart: 'M3 3v16a2 2 0 0 0 2 2h16 M7 15l4-4 3 3 6-6',
  receipt: 'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8 M12 17.5v-11',
  sliders: 'M4 21v-7 M4 10V3 M12 21v-9 M12 8V3 M20 21v-5 M20 12V3 M1 14h6 M9 8h6 M17 16h6',
  plus: 'M5 12h14 M12 5v14',
  masuk: 'M17 7 7 17 M17 17H7V7',
  keluar: 'M7 7h10v10 M7 17 17 7',
  download: 'M12 15V3 M7 10l5 5 5-5 M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4',
  upload: 'M12 3v12 M7 8l5-5 5 5 M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4',
  check: 'M20 6 9 17l-5-5',
  x: 'M18 6 6 18 M6 6l12 12',
  edit: 'M12 20h9 M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z',
  trash: 'M3 6h18 M8 6V4h8v2 M19 6l-1 14H6L5 6',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2',
  printer: 'M6 9V2h12v7 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v8H6z',
  coffee: 'M10 2v2 M14 2v2 M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1 M6 2v2',
  bag: 'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z M3 6h18 M16 10a4 4 0 0 1-8 0',
  shirt: 'M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z',
  store: 'M3 9l1-5h16l1 5 M3 9v11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V9 M3 9h18 M9 21v-6h6v6',
  cart: 'M8 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z M19 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12',
};
const ic = (n, c = 'w-[18px] h-[18px]') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="${c} shrink-0" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const IKON_JENIS = { kopi: 'coffee', seller: 'bag', thrift: 'shirt', warung: 'store', minimarket: 'cart' };
const DESK_JENIS = {
  kopi: 'HPP per resep, stok bahan berkurang otomatis.',
  seller: 'Omzet 3 marketplace jadi satu.',
  thrift: 'Stok per barang, modal per bal.',
  warung: 'Ratusan barang dan catatan utang.',
  minimarket: 'Banyak barang dan beberapa akun kas.',
};

// ---------- state ----------
const NAV = [
  ['beranda', 'Beranda', 'grid'],
  ['kas', 'Buku kas', 'wallet'],
  ['stok', 'Stok barang', 'package', 'stok'],
  ['laba', 'Laba rugi', 'chart'],
  ['pajak', 'Rekap pajak', 'receipt', 'pajak'],
];
const ui = { kasBulan: null, kasTipe: 'semua', stokFilter: 'semua', stokCari: '', labaBulan: null, pajakTahun: null, onbTab: 'daftar', onbJenis: 'kopi' };
let modal = null;

const rute = () => (location.hash.replace('#/', '') || 'beranda');
const boleh = (r) => {
  const n = NAV.find((x) => x[0] === r);
  return r === 'pengaturan' || (n && (!n[3] || d.fitur[n[3]]));
};

function terapkanTema() {
  const gelap = d.tema === 'gelap' || (d.tema === 'sistem' && matchMedia('(prefers-color-scheme: dark)').matches);
  if (gelap) document.documentElement.dataset.komalima = 'Gelap';
  else delete document.documentElement.dataset.komalima;
}

function toast(pesan) {
  const t = $('#toast');
  t.innerHTML = `<div class="tile raised px-4 py-3 text-sm font-bold">${esc(pesan)}</div>`;
  clearTimeout(toast.h);
  toast.h = setTimeout(() => (t.innerHTML = ''), 2600);
}

// ---------- bagian umum ----------
const logo = () => `<div class="flex items-center gap-2"><span class="grid place-items-center w-[30px] h-[30px] rounded-[9px] bg-hero text-onhero mono font-bold text-sm">,5</span><span class="font-bold text-[22px] tracking-tight">komalima</span></div>`;

function kepala(judul, sub, aksi = '') {
  return `<header class="flex flex-wrap items-center gap-3 px-4 pt-4 lg:px-2 lg:pt-1 mb-3">
    <div class="flex-1 min-w-0">
      <h1 class="text-[22px] lg:text-[28px] font-bold tracking-tight">${judul}</h1>
      <p class="text-sm text-t2 truncate">${sub}</p>
    </div>
    <div class="flex items-center gap-2">${aksi}
      <a href="#/pengaturan" class="btn btn-icon lg:hidden" aria-label="Pengaturan">${ic('sliders')}</a>
    </div>
  </header>`;
}
const tombolCatat = (cls = '') => `<button class="btn btn-primary ${cls}" data-act="catat">${ic('plus', 'w-4 h-4')}Catat transaksi</button>`;

function shell(isi) {
  const r = rute();
  const p = d.profil;
  const navItem = ([id, label, ikon]) => `<a href="#/${id}" class="flex items-center gap-2.5 h-10 px-3 rounded-[10px] text-sm ${r === id ? 'bg-sel font-bold text-ink' : 'font-semibold text-t2 hover:text-ink'}" ${r === id ? 'aria-current="page"' : ''}>${ic(ikon)}${label}${id === 'stok' ? jumlahTipis() : ''}</a>`;
  const navAktif = NAV.filter((n) => !n[3] || d.fitur[n[3]]);
  const bawah = [['beranda', 'Beranda', 'grid'], ['kas', 'Kas', 'wallet'], null, ...(d.fitur.stok ? [['stok', 'Stok', 'package']] : []), ['laba', 'Laporan', 'chart']];
  return `<div class="lg:flex lg:gap-3 lg:p-3 lg:h-screen">
    <aside class="tile hidden lg:flex flex-col w-[248px] shrink-0 px-3 pt-5 pb-3 gap-1" aria-label="Navigasi">
      <div class="px-2">${logo()}</div>
      <div class="h-4"></div>
      <a href="#/pengaturan" class="flex items-center gap-2.5 raised rounded-xl p-2.5">
        <span class="grid place-items-center w-8 h-8 rounded-lg bg-hero text-onhero text-xs font-bold">${esc(inisial(p.nama))}</span>
        <span class="min-w-0"><span class="block text-sm font-semibold truncate">${esc(p.nama)}</span><span class="block text-xs text-t2 truncate">${esc(K.JENIS[p.jenis])}${p.kota ? ' · ' + esc(p.kota) : ''}</span></span>
      </a>
      <div class="h-5"></div>
      ${navAktif.map(navItem).join('')}
      <div class="flex-1"></div>
      ${d.fitur.kredit ? `<div class="raised rounded-xl p-4 mb-1"><p class="font-bold text-sm">Laporan siap kredit</p><p class="text-xs text-t2 mt-1.5 leading-relaxed">PDF laba rugi 6 bulan untuk pengajuan pinjaman.</p><a href="#/laba" class="inline-block mt-2 text-xs font-bold underline">Buat PDF →</a></div>` : ''}
      ${navItem(['pengaturan', 'Pengaturan', 'sliders'])}
    </aside>
    <main id="main" class="flex-1 min-w-0 lg:overflow-y-auto pb-28 lg:pb-2">${isi}</main>
  </div>
  <nav class="lg:hidden fixed bottom-0 inset-x-0 z-30 raised border-t hairline flex items-center justify-between px-3 pt-2 pb-6" aria-label="Navigasi bawah">
    ${bawah.map((n) => n ? `<a href="#/${n[0]}" class="w-16 flex flex-col items-center gap-1 text-[11px] ${r === n[0] ? 'font-bold text-ink' : 'font-semibold text-t2'}">${ic(n[2], 'w-5 h-5')}${n[1]}</a>`
      : `<button data-act="catat" class="btn btn-primary w-14 h-14 !p-0" aria-label="Catat transaksi">${ic('plus', 'w-6 h-6')}</button>`).join('')}
  </nav>`;
}
function jumlahTipis() {
  const n = d.barang.filter((b) => !K.pakaiResep(d, b) && K.statusStok(b) !== 'aman').length;
  return n ? `<span class="ml-auto mono text-xs text-warn">${n}</span>` : '';
}

// ---------- Beranda ----------
function vBeranda() {
  const hari = hariIni();
  const hk = K.ringkasHari(d, hari);
  const lalu = new Date(hari + 'T12:00'); lalu.setMonth(lalu.getMonth() - 1);
  const lb = K.labaSampai(d, hari);
  const lbLalu = K.labaSampai(d, K.tglLokal(lalu).slice(0, 10));
  const saldo = K.saldoPerAkun(d);
  const tgl = Number(hari.slice(8));
  const arus = K.arusHarian(d, hari);
  const maks = Math.max(1, ...arus.flatMap((a) => [a.masuk, a.keluar]));
  const tipis = d.barang.filter((b) => !K.pakaiResep(d, b) && K.statusStok(b) !== 'aman').sort((a, b) => a.stok / (a.min || 1) - b.stok / (b.min || 1));
  const terakhir = [...d.trx].sort((a, b) => b.tgl.localeCompare(a.tgl)).slice(0, 5);
  const omzetTh = K.omzetTahun(d, hari.slice(0, 4), hari.slice(5, 7));

  return kepala(namaBulan(bulanIni()), tglPanjang(hari), `<button class="btn hidden sm:inline-flex" data-act="csv">${ic('download', 'w-4 h-4')}Ekspor</button>${tombolCatat('hidden lg:inline-flex')}`) + `
  <div class="grid grid-cols-2 lg:grid-cols-12 gap-3 px-4 lg:px-0">
    <section class="tile tile-hero col-span-2 lg:col-span-5 lg:row-span-1 p-5 lg:p-6 flex flex-col justify-between gap-4 order-1 lg:order-2" data-in>
      <div><p class="font-semibold text-onhero2">Saldo kas sekarang</p>
      <p class="text-[36px] lg:text-[48px] font-bold tracking-tight leading-tight" data-angka="${K.saldoTotal(d)}">${rp(K.saldoTotal(d))}</p></div>
      <div>${Object.entries(saldo).map(([a, v]) => `<div class="flex items-center h-10 lg:h-11 border-t border-heroline text-sm"><span class="flex-1 text-onhero2">${esc(a)}</span><span class="mono">${rp(v)}</span></div>`).join('')}
      ${d.fitur.utang ? `<div class="flex items-center h-10 border-t border-heroline text-sm"><span class="flex-1 text-onhero2">Piutang pelanggan</span><span class="mono">${rp(K.piutang(d))}</span></div>` : ''}</div>
    </section>

    <section class="tile tile-moment col-span-2 lg:col-span-4 p-5 lg:p-6 order-3 lg:order-1" data-in>
      <div class="flex items-start gap-3"><p class="flex-1 font-bold">Laba bersih ${tgl > 1 ? `1–${tgl} ${BULAN[Number(hari.slice(5, 7)) - 1].slice(0, 3)}` : 'hari ini'}</p><a href="#/laba" class="text-sm font-bold underline shrink-0">Rincian →</a></div>
      <div class="struk mt-5 mx-1 lg:mx-2 p-4 lg:p-5 -rotate-2 shadow-[0_10px_18px_rgba(15,19,22,.2)] text-[12px] xl:text-[13px] space-y-2">
        <div class="flex justify-between gap-3"><b class="truncate">${esc(d.profil.nama.toUpperCase())}</b><span class="soft shrink-0">${hari.slice(8)}/${hari.slice(5, 7)}</span></div><hr>
        <div class="flex justify-between gap-3"><span>Penjualan</span><span>${num(lb.pendapatan)}</span></div>
        <div class="flex justify-between gap-3 soft"><span>Modal barang</span><span>-${num(lb.hpp)}</span></div>
        <div class="flex justify-between gap-3 soft"><span>Biaya</span><span>-${num(lb.biaya)}</span></div><hr>
        <div class="flex justify-between items-baseline gap-3"><b>LABA</b><b class="text-lg xl:text-xl whitespace-nowrap">${rp(lb.laba)}</b></div>
        <p class="text-xs" style="color:var(${lb.laba >= lbLalu.laba ? '--positive' : '--negative'})">${ubahTeks(ubah(lb.laba, lbLalu.laba), 'periode sama bulan lalu') || '&nbsp;'}</p>
      </div>
    </section>

    <div class="contents lg:flex lg:flex-col lg:col-span-3 gap-3 order-2 lg:order-3">
      <section class="tile p-4 lg:p-5 flex-1 flex flex-col justify-between gap-2" data-in>
        <p class="flex items-center gap-2 text-[13px] lg:text-sm font-semibold text-t2"><span class="text-pos">${ic('masuk', 'w-3.5 h-3.5')}</span>Masuk hari ini</p>
        <div><p class="text-xl lg:text-[32px] font-bold tracking-tight">${rp(hk.masuk)}</p><p class="mono text-[11px] lg:text-xs text-t2">${hk.masuk ? d.trx.filter((t) => t.tgl.startsWith(hari) && t.tipe === 'masuk').length + ' transaksi' : 'belum ada uang masuk'}</p></div>
      </section>
      <section class="tile p-4 lg:p-5 flex-1 flex flex-col justify-between gap-2" data-in>
        <p class="flex items-center gap-2 text-[13px] lg:text-sm font-semibold text-t2"><span class="text-neg">${ic('keluar', 'w-3.5 h-3.5')}</span>Keluar hari ini</p>
        <div><p class="text-xl lg:text-[32px] font-bold tracking-tight">${rp(hk.keluar)}</p><p class="mono text-[11px] lg:text-xs text-t2">${d.trx.filter((t) => t.tgl.startsWith(hari) && t.tipe === 'keluar').length} transaksi</p></div>
      </section>
    </div>

    ${d.fitur.stok && tipis.length ? `<a href="#/stok" class="tile col-span-2 lg:hidden flex items-center gap-3 px-4 h-16 order-4" data-in>
      <span class="grid place-items-center w-9 h-9 rounded-[10px] raised text-warn">${ic('package')}</span>
      <span class="flex-1 min-w-0"><b class="block text-sm">${tipis.length} barang hampir habis</b><span class="block text-xs text-t2 truncate">${esc(tipis.map((b) => b.nama).join(', '))}</span></span>›</a>` : ''}

    <section class="tile col-span-2 lg:col-span-8 p-4 lg:p-6 order-5" data-in>
      <div class="flex items-center gap-3 mb-4"><h2 class="flex-1 font-bold lg:text-base text-[15px]">Arus kas 7 hari</h2>
        <span class="flex items-center gap-1.5 text-xs text-t2"><span class="w-2.5 h-2.5 rounded-sm bg-cmain"></span>Masuk</span>
        <span class="flex items-center gap-1.5 text-xs text-t2"><span class="w-2.5 h-2.5 rounded-sm bg-csub"></span>Keluar</span></div>
      <div class="flex items-end gap-1 lg:gap-2 h-[150px] lg:h-[180px] border-b border-muted" role="img" aria-label="Grafik uang masuk dan keluar 7 hari terakhir">
        ${arus.map((a, i) => `<div class="flex-1 h-full flex items-end justify-center gap-1" title="${tglPendek(a.tgl)}: masuk ${rp(a.masuk)}, keluar ${rp(a.keluar)}">
          <div class="bar w-3 lg:w-[22px] ${i === 6 ? 'bg-accent' : 'bg-cmain'}" style="height:${(a.masuk / maks) * 100}%"></div>
          <div class="bar w-3 lg:w-[22px] bg-csub" style="height:${(a.keluar / maks) * 100}%"></div></div>`).join('')}
      </div>
      <div class="flex gap-1 lg:gap-2 mt-2">${arus.map((a, i) => `<span class="flex-1 text-center text-[11px] lg:text-xs ${i === 6 ? 'font-bold' : 'text-t2'}">${i === 6 ? 'Hari ini' : HARI[new Date(a.tgl + 'T12:00').getDay()]}</span>`).join('')}</div>
    </section>

    ${d.fitur.stok ? `<section class="tile hidden lg:flex lg:col-span-4 p-6 flex-col gap-3.5 order-6" data-in>
      <div class="flex"><h2 class="flex-1 font-bold">Stok hampir habis</h2><span class="mono text-xs text-warn">${tipis.length} barang</span></div>
      ${tipis.slice(0, 4).map((b) => `<div><div class="flex text-sm"><span class="flex-1 font-semibold">${esc(b.nama)}</span><span class="mono text-xs ${K.statusStok(b) === 'habis' ? 'text-neg' : 'text-warn'}">${qtyFmt(b.stok)} / min ${qtyFmt(b.min)} ${esc(b.satuan)}</span></div>
        <div class="track mt-1.5"><div style="width:${Math.min(100, (b.stok / (b.min || 1)) * 100)}%;background:var(${K.statusStok(b) === 'habis' || b.stok < b.min / 2 ? '--negative' : '--warning'})"></div></div></div>`).join('') || '<p class="text-sm text-t2">Semua stok aman.</p>'}
      <a href="#/stok" class="mt-auto text-sm font-bold underline">Lihat stok →</a>
    </section>` : ''}

    <section class="tile col-span-2 ${d.fitur.pajak ? 'lg:col-span-8' : 'lg:col-span-12'} px-4 lg:px-6 pt-4 lg:pt-5 pb-2 order-7" data-in>
      <div class="flex pb-2"><h2 class="flex-1 font-bold text-[15px] lg:text-base">Transaksi terakhir</h2><a href="#/kas" class="text-sm font-bold text-t2">Semua →</a></div>
      ${terakhir.map((t) => barisTrx(t)).join('') || kosongTeks('Belum ada transaksi. Mulai dari tombol Catat transaksi.')}
    </section>

    ${d.fitur.pajak ? `<section class="tile col-span-2 lg:col-span-4 p-4 lg:p-6 flex flex-col gap-2 order-8" data-in>
      <div class="flex"><h2 class="flex-1 font-bold text-[15px] lg:text-base">PPh 0,5% ${BULAN[Number(hari.slice(5, 7)) - 1]}</h2><span class="mono text-[11px] text-t2">estimasi</span></div>
      <p class="text-[28px] lg:text-[36px] font-bold tracking-tight">${rp(K.pph(K.omzetBulan(d, bulanIni())))}</p>
      <p class="mono text-xs text-t2">0,5% × omzet ${rp(K.omzetBulan(d, bulanIni()))}</p>
      <div class="mt-auto pt-3"><div class="flex text-xs mb-1.5"><span class="flex-1 text-t2">Omzet ${hari.slice(0, 4)}</span><span class="mono">${jt(omzetTh)} / batas 4,8 M</span></div>
      <div class="track h-2"><div style="width:${Math.min(100, (omzetTh / K.BATAS_OMZET) * 100)}%"></div></div></div>
    </section>` : ''}

    ${d.fitur.kredit ? `<a href="#/laba" class="col-span-2 lg:hidden raised rounded-2xl border hairline p-4 flex items-center gap-3 order-9"><span class="flex-1"><b class="block text-sm">Laporan siap kredit</b><span class="text-xs text-t2">PDF laba rugi 6 bulan</span></span><b class="text-sm">Buat PDF →</b></a>` : ''}
  </div>`;
}
const kosongTeks = (t) => `<p class="text-sm text-t2 py-6 text-center">${t}</p>`;

function ketTrx(t) {
  if (t.catatan) return t.catatan;
  if (t.items?.length) return t.items.map((it) => `${K.cari(d, it.id)?.nama || 'Barang'} × ${qtyFmt(it.qty)}`).join(', ');
  return t.kategori;
}
function barisTrx(t, hapus = false) {
  const masuk = t.tipe === 'masuk';
  return `<div class="flex items-center gap-3 lg:gap-4 min-h-[52px] py-2 border-t hairline">
    <span class="hidden lg:block mono text-xs text-t2 w-[88px] shrink-0">${tglPendek(t.tgl)} ${t.tgl.slice(11, 16)}</span>
    <span class="flex-1 min-w-0"><span class="block text-sm font-semibold truncate">${esc(ketTrx(t))}</span>
      <span class="block mono text-[11px] text-t2 lg:hidden">${tglPendek(t.tgl)} ${t.tgl.slice(11, 16)} · ${esc(t.metode)}</span>
      <span class="hidden lg:block text-xs text-t2">${esc(t.kategori)}</span></span>
    <span class="hidden lg:block text-xs text-t2 w-24 truncate">${esc(t.metode)}</span>
    <span class="mono text-sm text-right w-28 shrink-0 ${masuk ? 'text-pos' : ''}">${masuk ? '+' : '-'}${num(t.nominal)}</span>
    ${hapus ? `<button class="btn btn-icon !min-h-9 !w-9 text-t2" data-act="hapus-trx" data-id="${t.id}" aria-label="Hapus transaksi">${ic('trash', 'w-4 h-4')}</button>` : ''}
  </div>`;
}

// ---------- Buku kas ----------
function daftarBulan() {
  const set = new Set(d.trx.map((t) => K.ym(t.tgl)));
  set.add(bulanIni());
  return [...set].sort().reverse();
}
function vKas() {
  const bulan = ui.kasBulan || bulanIni();
  const semua = d.trx.filter((t) => K.ym(t.tgl) === bulan).sort((a, b) => b.tgl.localeCompare(a.tgl));
  const list = ui.kasTipe === 'semua' ? semua : semua.filter((t) => t.tipe === ui.kasTipe);
  const tunai = semua.filter((t) => t.metode !== 'Utang');
  const masuk = tunai.filter((t) => t.tipe === 'masuk').reduce((s, t) => s + t.nominal, 0);
  const keluar = tunai.filter((t) => t.tipe === 'keluar').reduce((s, t) => s + t.nominal, 0);
  const perHari = {};
  for (const t of list) (perHari[t.tgl.slice(0, 10)] ||= []).push(t);
  return kepala('Buku kas', `${semua.length} transaksi di ${namaBulan(bulan)}`,
    `<select class="input !w-auto !min-h-10 text-sm font-bold" data-set="kasBulan" aria-label="Pilih bulan">${daftarBulan().map((b) => `<option value="${b}" ${b === bulan ? 'selected' : ''}>${namaBulan(b, true)}</option>`).join('')}</select>
     <button class="btn hidden sm:inline-flex" data-act="csv">${ic('download', 'w-4 h-4')}Ekspor</button>${tombolCatat('hidden lg:inline-flex')}`) + `
  <div class="grid grid-cols-3 gap-2 lg:gap-3 px-4 lg:px-0">
    <section class="tile p-3 lg:p-5" data-in><p class="text-xs lg:text-sm font-semibold text-t2">Masuk</p><p class="text-base lg:text-[28px] font-bold text-pos">${jt(masuk)}</p></section>
    <section class="tile p-3 lg:p-5" data-in><p class="text-xs lg:text-sm font-semibold text-t2">Keluar</p><p class="text-base lg:text-[28px] font-bold">${jt(keluar)}</p></section>
    <section class="tile tile-hero p-3 lg:p-5" data-in><p class="text-xs lg:text-sm font-semibold text-onhero2">Selisih</p><p class="text-base lg:text-[28px] font-bold">${jt(masuk - keluar)}</p></section>
    <section class="tile col-span-3 px-4 lg:px-6 pt-4 pb-2" data-in>
      <div class="flex gap-2 mb-2">${[['semua', 'Semua'], ['masuk', 'Uang masuk'], ['keluar', 'Uang keluar']].map(([v, l]) => `<button class="chip" data-set="kasTipe" data-val="${v}" aria-pressed="${ui.kasTipe === v}">${l}</button>`).join('')}</div>
      ${Object.entries(perHari).map(([h, ts]) => `<p class="text-xs font-bold text-t2 pt-4 pb-1">${tglPanjang(h)}</p>${ts.map((t) => barisTrx(t, true)).join('')}`).join('') || kosongTeks('Belum ada transaksi di bulan ini.')}
    </section>
  </div>`;
}

// ---------- Stok ----------
function bisaDibuat(b) {
  return Math.floor(Math.min(...b.resep.map((r) => (K.cari(d, r.id)?.stok || 0) / r.qty)));
}
function vStok() {
  const fisik = d.barang.filter((b) => !K.pakaiResep(d, b));
  const nilai = fisik.reduce((s, b) => s + Math.max(b.stok, 0) * b.modal, 0);
  const potensi = fisik.reduce((s, b) => s + Math.max(b.stok, 0) * (b.jual || 0), 0);
  const tipis = fisik.filter((b) => K.statusStok(b) === 'tipis').length;
  const habis = fisik.filter((b) => K.statusStok(b) === 'habis');
  const kategori = [...new Set(d.barang.map((b) => b.kategori).filter(Boolean))];
  const chips = [['semua', 'Semua', d.barang.length], ['tipis', 'Hampir habis', tipis], ['habis', 'Habis', habis.length], ...kategori.map((k) => ['k:' + k, k])];
  return kepala('Stok barang', `${d.barang.length} barang`, `<button class="btn btn-primary" data-act="barang-baru">${ic('plus', 'w-4 h-4')}<span class="hidden sm:inline">Tambah barang</span></button>`) + `
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 px-4 lg:px-0">
    <section class="tile tile-hero col-span-2 lg:col-span-1 p-5 flex flex-col justify-between gap-2 lg:min-h-[140px]" data-in>
      <p class="text-sm font-semibold text-onhero2">Nilai stok (harga modal)</p>
      <div><p class="text-[32px] font-bold tracking-tight">${rp(nilai)}</p>${potensi ? `<p class="mono text-xs text-onhero2">potensi jual ${rp(potensi)}</p>` : ''}</div>
    </section>
    <section class="tile p-4 lg:p-5 flex flex-col justify-between" data-in><p class="text-sm font-semibold text-t2">Hampir habis</p><p class="text-[22px] lg:text-[28px] font-bold text-warn">${tipis} barang</p></section>
    <section class="tile p-4 lg:p-5 flex flex-col justify-between" data-in><p class="text-sm font-semibold text-t2">Habis</p><p class="text-[22px] lg:text-[28px] font-bold text-neg">${habis.length} barang</p>${habis[0] ? `<p class="mono text-xs text-t2 truncate">${esc(habis.map((b) => b.nama).join(', '))}</p>` : ''}</section>
    <section class="tile tile-moment hidden lg:flex flex-col justify-between p-5" data-in><p class="text-sm font-semibold">Menu dengan resep</p><p class="text-[28px] font-bold">${d.barang.length - fisik.length}</p></section>
    <section class="tile col-span-2 lg:col-span-4 px-4 lg:px-6 pt-4 pb-3" data-in>
      <div class="flex flex-wrap items-center gap-2 mb-3">
        <div class="scroll-x flex gap-2 flex-1 min-w-0">${chips.map(([v, l, n]) => `<button class="chip" data-set="stokFilter" data-val="${esc(v)}" aria-pressed="${ui.stokFilter === v}">${esc(l)}${n !== undefined ? ` <span class="mono text-xs opacity-70">${n}</span>` : ''}</button>`).join('')}</div>
        <input class="input lg:!w-64 text-sm" type="search" placeholder="Cari barang atau SKU" value="${esc(ui.stokCari)}" data-cari aria-label="Cari barang">
      </div>
      <div class="hidden lg:flex items-center gap-4 h-9 px-3 rounded-lg raised text-xs font-bold text-t2">
        <span class="flex-1">Barang</span><span class="w-32">Kategori</span><span class="w-36">Stok</span><span class="w-28 text-right">Modal</span><span class="w-28 text-right">Harga jual</span><span class="w-16 text-right">Margin</span><span class="w-9"></span>
      </div>
      <div id="stok-list">${daftarStok()}</div>
    </section>
  </div>`;
}
function daftarStok() {
  const q = ui.stokCari.toLowerCase();
  const f = ui.stokFilter;
  const urut = (b) => (K.pakaiResep(d, b) ? 1e9 : b.stok / (b.min || 1));
  const list = d.barang
    .filter((b) => !q || b.nama.toLowerCase().includes(q) || (b.sku || '').toLowerCase().includes(q))
    .filter((b) => f === 'semua' || (f.startsWith('k:') ? b.kategori === f.slice(2) : !K.pakaiResep(d, b) && K.statusStok(b) === f))
    .sort((a, b) => urut(a) - urut(b));
  if (!list.length) return kosongTeks(d.barang.length ? 'Tidak ada barang yang cocok.' : 'Belum ada barang. Tambahkan dari tombol Tambah barang.');
  return list.map((b) => {
    const resep = K.pakaiResep(d, b);
    const st = resep ? 'aman' : K.statusStok(b);
    const warna = { habis: 'var(--negative)', tipis: 'var(--warning)', aman: 'var(--positive)' }[st];
    const modal = K.modalUnit(d, b);
    const margin = b.jual ? (b.jual - modal) / b.jual : null;
    const stokTeks = resep ? `bisa ${num(bisaDibuat(b))} ${esc(b.satuan)}` : st === 'habis' ? '<b>Habis</b>' : `${qtyFmt(b.stok)} ${esc(b.satuan)}`;
    return `<div class="flex items-center gap-3 lg:gap-4 min-h-[60px] lg:min-h-[56px] px-0 lg:px-3 border-t hairline first:border-t-0 lg:first:border-t ${st === 'habis' ? 'lg:bg-[var(--track)]' : ''}">
      <span class="flex-1 min-w-0"><span class="block text-sm font-semibold truncate">${esc(b.nama)}</span>
        <span class="block mono text-[11px] text-t2 truncate">${esc(b.sku || '-')}<span class="lg:hidden">${b.jual ? ` · jual ${num(b.jual)}` : ''}${margin !== null ? ' · ' + pct(margin) : ''}</span></span></span>
      <span class="hidden lg:block w-32 text-[13px] text-t2 truncate">${esc(b.kategori || '-')}</span>
      <span class="w-auto lg:w-36 flex items-center gap-2 mono text-[13px]" style="${st === 'habis' ? 'color:var(--negative)' : ''}"><span class="dot" style="background:${resep ? 'var(--muted)' : warna}"></span>${stokTeks}</span>
      <span class="hidden lg:block w-28 text-right mono text-[13px] text-t2">${num(modal)}</span>
      <span class="hidden lg:block w-28 text-right mono text-[13px]">${b.jual ? num(b.jual) : '-'}</span>
      <span class="hidden lg:block w-16 text-right mono text-[13px]">${margin !== null ? pct(margin) : '-'}</span>
      <button class="btn btn-icon !min-h-9 !w-9 text-t2 shrink-0" data-act="barang-edit" data-id="${b.id}" aria-label="Ubah ${esc(b.nama)}">${ic('edit', 'w-4 h-4')}</button>
    </div>`;
  }).join('');
}

// ---------- Laba rugi ----------
function vLaba() {
  const bulan = ui.labaBulan || bulanIni();
  const berjalan = bulan === bulanIni();
  // Bulan berjalan dibandingkan dengan periode yang sama bulan lalu, bukan sebulan penuh.
  const tglLalu = (() => { const x = new Date(hariIni() + 'T12:00'); x.setMonth(x.getMonth() - 1); return K.tglLokal(x).slice(0, 10); })();
  const r = K.labaRugi(d, bulan);
  const rl = berjalan ? K.labaSampai(d, tglLalu) : K.labaRugi(d, K.geserBulan(bulan, -1));
  const periodeLalu = berjalan ? `1–${Number(tglLalu.slice(8))} ${BULAN[Number(tglLalu.slice(5, 7)) - 1].slice(0, 3)}` : namaBulan(K.geserBulan(bulan, -1), true);
  const enam = Array.from({ length: 6 }, (_, i) => K.geserBulan(bulan, i - 5)).map((b) => ({ b, ...K.labaRugi(d, b) }));
  const maks = Math.max(1, ...enam.map((x) => Math.abs(x.laba)));
  const rata = enam.reduce((s, x) => s + x.laba, 0) / 6;
  const bagi = r.pendapatan ? [['Modal barang', r.hpp], ...Object.entries(r.biayaPer).sort((a, b) => b[1] - a[1]), ['Laba bersih', r.laba]] : [];
  const baris = (l, v, cls = '') => `<div class="flex justify-between gap-3 ${cls}"><span>${l}</span><span>${v}</span></div>`;
  const tab = d.fitur.pajak ? `<div class="seg lg:hidden mx-4 mb-3"><button aria-pressed="true">Laba rugi</button><button data-go="pajak">Pajak</button></div>` : '';
  return kepala(`Laba rugi`, `${berjalan ? `1–${Number(hariIni().slice(8))} ${namaBulan(bulan)}` : namaBulan(bulan)} · dibanding ${periodeLalu}`,
    `<select class="input !w-auto !min-h-10 text-sm font-bold" data-set="labaBulan" aria-label="Pilih bulan">${daftarBulan().map((b) => `<option value="${b}" ${b === bulan ? 'selected' : ''}>${namaBulan(b, true)}</option>`).join('')}</select>
     <button class="btn" data-act="cetak">${ic('printer', 'w-4 h-4')}<span class="hidden sm:inline">Unduh PDF</span></button>`) + tab + `
  <div class="grid grid-cols-1 lg:grid-cols-[460px_1fr] gap-3 px-4 lg:px-0 print-area">
    <section class="tile tile-moment p-4 lg:p-8 lg:row-span-3 order-2 lg:order-1" data-in>
      <div class="struk p-4 lg:p-6 text-[12px] lg:text-[13px] space-y-2">
        <div class="text-center"><b class="text-sm">${esc(d.profil.nama.toUpperCase())}</b><p class="soft text-[11px]">LAPORAN LABA RUGI · ${namaBulan(bulan).toUpperCase()}</p></div><hr>
        <p class="soft text-[11px] font-bold">PENDAPATAN</p>
        ${Object.entries(r.pendapatanPer).map(([k, v]) => baris(esc(k), num(v))).join('') || baris('Belum ada penjualan', '0', 'soft')}
        ${baris('<b>Total pendapatan</b>', `<b>${num(r.pendapatan)}</b>`)}<hr>
        ${baris('Modal barang (HPP)', '-' + num(r.hpp), 'soft')}
        ${baris('<b>Laba kotor</b>', `<b>${num(r.labaKotor)}</b>`)}<hr>
        <p class="soft text-[11px] font-bold">BIAYA</p>
        ${Object.entries(r.biayaPer).map(([k, v]) => baris(k, '-' + num(v), 'soft')).join('') || baris('Belum ada biaya', '0', 'soft')}
        ${baris('<b>Total biaya</b>', `<b>-${num(r.biaya)}</b>`)}
        <hr style="border-top:2px solid var(--paper-ink)">
        <div class="flex justify-between items-center"><b>LABA BERSIH</b><b class="text-xl lg:text-2xl">${rp(r.laba)}</b></div>
        <p class="text-[11px]" style="color:var(${r.laba >= rl.laba ? '--positive' : '--negative'})">margin ${pct(r.margin)}${rl.pendapatan ? ' · ' + ubahTeks(ubah(r.laba, rl.laba), periodeLalu) : ''}</p>
      </div>
      ${r.pendapatan ? `<p class="text-[13px] mt-5 flex items-center gap-2 no-print">${ic('check', 'w-4 h-4')}Unduh PDF untuk lampiran pengajuan KUR.</p>` : ''}
    </section>
    <div class="grid grid-cols-3 gap-2 lg:gap-3 order-1 lg:order-2">
      ${[['Pendapatan', jt(r.pendapatan), ubah(r.pendapatan, rl.pendapatan), true], ['Margin kotor', pct(r.marginKotor), null], ['Total biaya', jt(r.biaya), ubah(r.biaya, rl.biaya), false]].map(([l, v, u, naikBagus]) =>
        `<section class="tile p-3 lg:p-5" data-in><p class="text-xs lg:text-sm font-semibold text-t2">${l}</p><p class="text-lg lg:text-[28px] font-bold tracking-tight">${v}</p><p class="mono text-[11px] lg:text-xs ${u === null ? 'text-t2' : (u >= 0) === naikBagus ? 'text-pos' : 'text-neg'}">${u === null ? '&nbsp;' : `${u >= 0 ? '+' : ''}${Math.round(u * 100)}%`}</p></section>`).join('')}
    </div>
    <section class="tile p-4 lg:p-6 order-3" data-in>
      <div class="flex mb-4"><h2 class="flex-1 font-bold text-[15px] lg:text-base">Laba bersih 6 bulan</h2><span class="mono text-xs text-t2">rata-rata ${jt(rata)}</span></div>
      <div class="flex items-end gap-3 lg:gap-6 h-[170px] border-b border-muted px-1">${enam.map((x, i) => `<div class="flex-1 h-full flex flex-col justify-end items-center gap-1">
        <span class="mono text-[11px] ${i === 5 ? 'font-bold' : 'text-t2'}">${(x.laba / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })}</span>
        <div class="bar w-full max-w-[40px] ${i === 5 ? 'bg-accent' : x.laba < 0 ? 'bg-neg' : 'bg-csub'}" style="height:${(Math.abs(x.laba) / maks) * 80}%"></div></div>`).join('')}</div>
      <div class="flex gap-3 lg:gap-6 mt-2 px-1">${enam.map((x, i) => `<span class="flex-1 text-center text-[11px] lg:text-xs ${i === 5 ? 'font-bold' : 'text-t2'}">${BULAN[Number(x.b.slice(5)) - 1].slice(0, 3)}</span>`).join('')}</div>
    </section>
    <section class="tile p-4 lg:p-6 order-4" data-in>
      <div class="flex mb-3"><h2 class="flex-1 font-bold text-[15px] lg:text-base">Dari tiap Rp 100 penjualan</h2><span class="mono text-xs text-t2">% pendapatan</span></div>
      ${bagi.map(([l, v], i) => { const p = Math.max(0, (v / r.pendapatan) * 100); const akhir = i === bagi.length - 1; return `<div class="flex items-center gap-3 py-1.5">
        <span class="w-32 lg:w-48 text-[13px] lg:text-sm ${akhir ? 'font-bold' : ''}">${esc(l)}</span><div class="track flex-1"><div style="width:${p}%;${akhir ? 'background:var(--positive)' : ''}"></div></div>
        <span class="mono text-xs w-8 text-right ${akhir ? 'font-bold text-pos' : ''}">${Math.round((v / r.pendapatan) * 100)}</span></div>`; }).join('') || kosongTeks('Belum ada penjualan bulan ini.')}
    </section>
    ${d.fitur.kredit ? `<section class="tile p-4 lg:p-6 order-5 lg:col-span-2" data-in>
      <h2 class="font-bold text-[15px] lg:text-base mb-2">Ringkasan 6 bulan untuk pengajuan kredit</h2>
      <div class="scroll-x"><table class="w-full text-sm min-w-[520px]"><thead><tr class="text-xs text-t2 text-left"><th class="py-2 font-bold">Bulan</th><th class="text-right font-bold">Pendapatan</th><th class="text-right font-bold">HPP</th><th class="text-right font-bold">Biaya</th><th class="text-right font-bold">Laba bersih</th></tr></thead>
      <tbody class="mono">${enam.map((x) => `<tr class="border-t hairline"><td class="py-2 font-sans font-semibold">${namaBulan(x.b)}</td><td class="text-right">${num(x.pendapatan)}</td><td class="text-right">${num(x.hpp)}</td><td class="text-right">${num(x.biaya)}</td><td class="text-right font-bold">${num(x.laba)}</td></tr>`).join('')}</tbody></table></div>
    </section>` : ''}
  </div>`;
}

// ---------- Rekap pajak ----------
function vPajak() {
  const tahun = ui.pajakTahun || bulanIni().slice(0, 4);
  const sekarang = bulanIni();
  const akhir = tahun === sekarang.slice(0, 4) ? Number(sekarang.slice(5)) : 12;
  const bulan = Array.from({ length: akhir }, (_, i) => `${tahun}-${K.pad(i + 1)}`).reverse().filter((b) => b <= sekarang);
  const kanal = [...new Set(d.trx.filter((t) => t.kategori === 'Penjualan' && t.tgl.startsWith(tahun)).map((t) => t.metode))];
  const rows = bulan.map((b) => { const r = K.labaRugi(d, b); return { b, per: r.pendapatanPer, omzet: r.pendapatan, pph: K.pph(r.pendapatan) }; });
  const omzetTh = rows.reduce((s, x) => s + x.omzet, 0);
  const lalu = K.geserBulan(sekarang, -1);
  const rLalu = { omzet: K.omzetBulan(d, lalu) };
  const batasSetor = `15 ${BULAN[Number(sekarang.slice(5)) - 1].slice(0, 3)} ${sekarang.slice(0, 4)}`;
  const total = rows.reduce((s, x) => s + x.omzet, 0);
  const perKanal = kanal.map((k) => [k, rows.reduce((s, x) => s + (x.per[k] || 0), 0)]).sort((a, b) => b[1] - a[1]);
  const warnaKanal = ['var(--ink)', 'var(--text-2)', 'var(--muted)', 'var(--paper)', 'var(--line)'];
  const sudah = d.setor[lalu];
  const tab = `<div class="seg lg:hidden mx-4 mb-3"><button data-go="laba">Laba rugi</button><button aria-pressed="true">Pajak</button></div>`;
  return kepala(`Rekap pajak ${tahun}`, 'PPh final 0,5% dari omzet semua kanal',
    `<select class="input !w-auto !min-h-10 text-sm font-bold" data-set="pajakTahun" aria-label="Pilih tahun">${[...new Set([sekarang.slice(0, 4), ...d.trx.map((t) => t.tgl.slice(0, 4))])].sort().reverse().map((y) => `<option ${y === tahun ? 'selected' : ''}>${y}</option>`).join('')}</select>
     <button class="btn hidden sm:inline-flex" data-act="csv-pajak">${ic('download', 'w-4 h-4')}Unduh Excel</button>`) + tab + `
  <div class="grid grid-cols-1 lg:grid-cols-[440px_1fr_340px] gap-3 px-4 lg:px-0">
    <section class="tile tile-hero p-5 lg:p-6 flex flex-col gap-3 justify-between" data-in>
      <p class="font-semibold text-onhero2">PPh final ${BULAN[Number(lalu.slice(5)) - 1]}</p>
      <div><p class="text-[36px] lg:text-[48px] font-bold tracking-tight leading-tight">${rp(K.pph(rLalu.omzet))}</p><p class="mono text-xs text-onhero2">0,5% × omzet ${rp(rLalu.omzet)}</p></div>
      <div class="flex flex-wrap items-center gap-2">
        <span class="inline-flex items-center gap-1.5 border border-current rounded-lg px-2.5 py-1 text-xs font-bold">${ic(sudah ? 'check' : 'clock', 'w-3.5 h-3.5')}${sudah ? 'Sudah disetor ' + tglPendek(sudah) : 'Setor paling lambat ' + batasSetor}</span>
        <button class="btn !min-h-9 text-xs ml-auto" data-act="setor" data-bulan="${lalu}">${sudah ? 'Batalkan tanda' : 'Tandai sudah setor'}</button>
      </div>
    </section>
    <section class="tile p-5 lg:p-6 flex flex-col justify-between gap-3" data-in>
      <p class="font-semibold text-t2">Omzet ${tahun}${tahun === sekarang.slice(0, 4) ? ' sampai ' + BULAN[Number(sekarang.slice(5)) - 1] : ''}</p>
      <div class="flex items-baseline gap-2"><p class="text-[28px] lg:text-[36px] font-bold tracking-tight">${omzetTh >= 1e9 ? (omzetTh / 1e9).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' M' : jt(omzetTh)}</p><span class="mono text-xs text-t2">/ batas Rp 4,8 M</span></div>
      <div><div class="track h-2.5"><div style="width:${Math.min(100, (omzetTh / K.BATAS_OMZET) * 100)}%"></div></div><p class="mono text-[11px] text-t2 mt-1.5">${pct(omzetTh / K.BATAS_OMZET)} terpakai</p></div>
    </section>
    <section class="tile tile-moment p-5 lg:p-6 flex flex-col gap-3" data-in>
      <p class="font-bold">Omzet per kanal</p>
      <div class="flex h-4 rounded overflow-hidden gap-0.5">${perKanal.map(([k, v], i) => `<div style="width:${(v / (total || 1)) * 100}%;background:${warnaKanal[i % 5]}" title="${esc(k)}"></div>`).join('')}</div>
      ${perKanal.map(([k, v], i) => `<div class="flex items-center gap-2 text-sm"><span class="w-2.5 h-2.5 rounded-sm" style="background:${warnaKanal[i % 5]}"></span><span class="flex-1">${esc(k)}</span><span class="mono">${pct(v / (total || 1))}</span></div>`).join('') || '<p class="text-sm">Belum ada penjualan.</p>'}
    </section>
    <section class="tile lg:col-span-3 px-4 lg:px-6 pt-4 pb-3" data-in>
      <div class="scroll-x"><table class="w-full text-sm min-w-[640px]">
        <thead><tr class="text-xs text-t2"><th class="text-left py-2 font-bold">Bulan</th>${kanal.map((k) => `<th class="text-right font-bold">${esc(k)}</th>`).join('')}<th class="text-right font-bold">Total omzet</th><th class="text-right font-bold">PPh 0,5%</th><th class="text-left font-bold pl-6">Status</th></tr></thead>
        <tbody>${rows.map((x) => { const st = d.setor[x.b]; const jalan = x.b === sekarang; return `<tr class="border-t hairline">
          <td class="py-3 font-semibold">${BULAN[Number(x.b.slice(5)) - 1]}</td>${kanal.map((k) => `<td class="text-right mono text-t2">${num(x.per[k] || 0)}</td>`).join('')}
          <td class="text-right mono font-bold">${num(x.omzet)}</td><td class="text-right mono font-bold">${num(x.pph)}</td>
          <td class="pl-6">${jalan ? '<span class="text-t2 text-[13px]">Bulan berjalan</span>' : !x.omzet ? '<span class="text-t2 text-[13px]">-</span>' : `<button class="inline-flex items-center gap-2 text-[13px] ${st ? 'text-t2' : 'font-bold text-warn'}" data-act="setor" data-bulan="${x.b}"><span class="dot" style="background:var(${st ? '--positive' : '--warning'})"></span>${st ? 'Lunas ' + tglPendek(st) : 'Belum setor'}</button>`}</td></tr>`; }).join('')}</tbody>
        <tfoot><tr class="border-t-2 border-ink font-bold"><td class="py-3">Total</td>${kanal.map((k) => `<td class="text-right mono">${num(rows.reduce((s, x) => s + (x.per[k] || 0), 0))}</td>`).join('')}<td class="text-right mono">${num(total)}</td><td class="text-right mono">${num(rows.reduce((s, x) => s + x.pph, 0))}</td><td></td></tr></tfoot>
      </table></div>
      <p class="text-[13px] text-t2 mt-3 raised rounded-lg px-3 py-2.5">Estimasi dari transaksi yang dicatat. Cek aturan terbaru sebelum setor.</p>
    </section>
  </div>`;
}

// ---------- Pengaturan ----------
const FITUR = [
  ['stok', 'Stok barang', 'Berkurang otomatis saat terjual'],
  ['hpp', 'HPP per resep', 'Modal dihitung per menu'],
  ['pajak', 'Rekap pajak 0,5%', 'Estimasi PPh final tiap bulan'],
  ['kredit', 'Laporan siap kredit', 'Ringkasan 6 bulan untuk pinjaman'],
  ['utang', 'Utang pelanggan', 'Bayar nanti dan pelunasan'],
];
function vPengaturan() {
  const p = d.profil;
  const dipakai = (a) => d.trx.some((t) => t.metode === a);
  return kepala('Pengaturan', esc(p.nama)) + `
  <div class="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-3 px-4 lg:px-0">
    <div class="flex flex-col gap-3">
      <section class="tile p-4 lg:p-6" data-in>
        <h2 class="font-bold mb-3">Profil usaha</h2>
        <div class="grid sm:grid-cols-3 gap-3">
          <div><label class="lbl text-t2" for="p-nama">Nama usaha</label><input id="p-nama" class="input" data-profil="nama" value="${esc(p.nama)}" maxlength="60"></div>
          <div><label class="lbl text-t2" for="p-jenis">Jenis usaha</label><select id="p-jenis" class="input" data-profil="jenis">${Object.entries(K.JENIS).map(([k, v]) => `<option value="${k}" ${k === p.jenis ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
          <div><label class="lbl text-t2" for="p-kota">Kota</label><input id="p-kota" class="input" data-profil="kota" value="${esc(p.kota || '')}" maxlength="40"></div>
        </div>
      </section>
      <section class="tile px-4 lg:px-6 pt-4 pb-2" data-in>
        <div class="flex pb-2"><h2 class="flex-1 font-bold">Fitur yang ditampilkan</h2><span class="mono text-xs text-t2">${Object.values(d.fitur).filter(Boolean).length + 1} dari ${FITUR.length + 1} aktif</span></div>
        <div class="flex items-center gap-3 min-h-[60px] border-t hairline"><span class="flex-1"><b class="block text-sm">Buku kas</b><span class="text-xs text-t2">Uang masuk dan keluar</span></span><span class="mono text-xs text-t2">Selalu aktif</span></div>
        ${FITUR.map(([k, l, s]) => `<div class="flex items-center gap-3 min-h-[60px] border-t hairline"><span class="flex-1"><b class="block text-sm" id="f-${k}">${l}</b><span class="text-xs text-t2">${s}</span></span>
          <button class="switch" role="switch" aria-checked="${!!d.fitur[k]}" aria-labelledby="f-${k}" data-act="fitur" data-k="${k}" ${k === 'hpp' && !d.fitur.stok ? 'disabled style="opacity:.4"' : ''}><span></span></button></div>`).join('')}
      </section>
    </div>
    <div class="flex flex-col gap-3">
      <section class="tile p-4 lg:p-6" data-in>
        <h2 class="font-bold mb-3">Tampilan</h2>
        <div class="seg">${[['terang', 'Terang'], ['gelap', 'Gelap'], ['sistem', 'Ikuti sistem']].map(([v, l]) => `<button data-act="tema" data-val="${v}" aria-pressed="${d.tema === v}">${l}</button>`).join('')}</div>
      </section>
      <section class="tile px-4 lg:px-6 pt-4 pb-3" data-in>
        <h2 class="font-bold pb-2">Akun kas</h2>
        ${d.akun.map((a) => `<div class="flex items-center min-h-[44px] border-t hairline text-sm"><span class="flex-1">${esc(a)}</span>
          ${dipakai(a) ? '<span class="mono text-xs text-t2">dipakai</span>' : `<button class="text-xs font-bold text-neg" data-act="hapus-akun" data-val="${esc(a)}">Hapus</button>`}</div>`).join('')}
        <form class="flex gap-2 pt-2" data-form="akun"><input class="input text-sm" name="akun" placeholder="Nama akun, mis. Rekening BRI" maxlength="30" aria-label="Nama akun baru"><button class="btn shrink-0">Tambah</button></form>
      </section>
      <section class="tile p-4 lg:p-6 flex flex-col gap-2" data-in>
        <h2 class="font-bold mb-1">Data</h2>
        <p class="text-xs text-t2 mb-1">Data tersimpan di browser perangkat ini. Unduh cadangan secara rutin.</p>
        <button class="btn justify-start" data-act="cadangan">${ic('download', 'w-4 h-4')}Unduh cadangan (.json)</button>
        <label class="btn justify-start cursor-pointer">${ic('upload', 'w-4 h-4')}Pulihkan dari cadangan<input type="file" accept="application/json,.json" class="sr-only" data-pulihkan></label>
        <button class="btn justify-start" data-act="csv">${ic('download', 'w-4 h-4')}Ekspor transaksi (Excel/CSV)</button>
        <button class="btn btn-danger justify-start mt-2" data-act="reset">${ic('trash', 'w-4 h-4')}Hapus semua data</button>
      </section>
    </div>
  </div>`;
}

// ---------- Daftar / Masuk ----------
function vOnboarding() {
  const kartu = (k, besar) => `<button class="tile text-left ${ui.onbJenis === k ? 'tile-moment' : ''} p-4 lg:p-6 flex ${besar ? 'lg:flex-col lg:justify-between lg:row-span-2' : 'lg:flex-col lg:justify-between'} items-center lg:items-start gap-3" style="${ui.onbJenis === k ? 'outline:2px solid var(--ink);outline-offset:-2px' : ''}" data-act="onb-jenis" data-val="${k}" aria-pressed="${ui.onbJenis === k}">
      <span class="grid place-items-center w-10 h-10 lg:w-12 lg:h-12 rounded-xl raised shrink-0">${ic(IKON_JENIS[k], 'w-5 h-5')}</span>
      <span class="flex-1 lg:flex-none"><b class="block text-[15px] lg:text-lg">${K.JENIS[k]}</b><span class="block text-xs lg:text-[13px] text-t2 mt-0.5">${DESK_JENIS[k]}</span></span></button>`;
  const daftar = ui.onbTab === 'daftar';
  return `<div class="min-h-screen lg:h-screen lg:flex gap-3 p-4 lg:p-3">
    <section class="tile lg:w-[520px] shrink-0 p-5 lg:px-14 lg:py-10 flex flex-col gap-5">
      ${logo()}
      <div class="lg:flex-1"></div>
      <div><h1 class="text-[28px] lg:text-[32px] font-bold leading-tight tracking-tight">Catat kas, laba, dan stok usahamu di satu tempat</h1>
      <p class="text-t2 mt-2">Gratis, data tersimpan di perangkat ini.</p></div>
      <div class="seg"><button data-act="onb-tab" data-val="daftar" aria-pressed="${daftar}">Daftar</button><button data-act="onb-tab" data-val="masuk" aria-pressed="${!daftar}">Masuk</button></div>
      ${daftar ? `<form class="flex flex-col gap-4" data-form="daftar">
        <div><label class="lbl" for="o-nama">Nama usaha</label><input id="o-nama" name="nama" class="input" required maxlength="60" placeholder="mis. Kopi Senja" autocomplete="organization"></div>
        <div><label class="lbl" for="o-kota">Kota <span class="font-normal text-t2">(opsional)</span></label><input id="o-kota" name="kota" class="input" maxlength="40" placeholder="mis. Bandung"></div>
        <button class="btn btn-primary min-h-[52px] text-[15px]">Mulai catat ${ic('check', 'w-4 h-4')}</button>
      </form>
      <button class="text-sm font-bold underline self-start" data-act="demo">Coba dulu dengan data contoh kedai kopi</button>`
      : `<div class="flex flex-col gap-3"><p class="text-sm text-t2">Belum ada data di perangkat ini. Pindah dari HP atau laptop lain? Pulihkan dari file cadangan yang kamu unduh di Pengaturan.</p>
        <label class="btn btn-primary min-h-[52px] cursor-pointer">${ic('upload', 'w-4 h-4')}Pilih file cadangan<input type="file" accept="application/json,.json" class="sr-only" data-pulihkan></label></div>`}
      <div class="lg:flex-1"></div>
    </section>
    ${daftar ? `<section class="flex-1 flex flex-col gap-3 mt-6 lg:mt-0">
      <div class="px-1 lg:px-3 lg:pt-7"><p class="mono text-xs text-t2">Pilih jenis usaha</p><h2 class="text-xl lg:text-[28px] font-bold tracking-tight">Usahamu jualan apa?</h2><p class="text-sm text-t2">Bisa diganti kapan saja.</p></div>
      <div class="flex-1 grid gap-3 lg:grid-cols-3 lg:grid-rows-2">${kartu('kopi', true)}${['seller', 'thrift', 'warung', 'minimarket'].map((k) => kartu(k)).join('')}</div>
    </section>` : ''}
  </div>`;
}

// ---------- Modal: catat transaksi ----------
function bukaCatat() {
  modal = { jenis: 'catat', tipe: 'masuk', kategori: 'Penjualan', metode: d.akun[0], nominal: '', catatan: '', items: [], manual: false, error: '' };
  renderModal(true);
}
const butuhBarang = (m) => d.fitur.stok && ((m.tipe === 'masuk' && m.kategori === 'Penjualan') || (m.tipe === 'keluar' && m.kategori === 'Beli stok'));
const hitungNominal = (m) => m.items.reduce((s, it) => s + it.qty * it.harga, 0);
function vCatat() {
  const m = modal;
  const pilihBarang = butuhBarang(m);
  const kandidat = d.barang.filter((b) => (m.kategori === 'Beli stok' ? !K.pakaiResep(d, b) : true));
  const metode = [...d.akun, ...(d.fitur.utang && m.tipe === 'masuk' && m.kategori === 'Penjualan' ? ['Utang'] : [])];
  const kategori = K.KATEGORI[m.tipe].filter((k) => k !== 'Pelunasan utang' || d.fitur.utang);
  const nominal = pilihBarang && m.items.length && !m.manual ? hitungNominal(m) : m.nominal;
  return `<div class="flex flex-col gap-5">
    <div class="seg !p-1"><button data-m="tipe" data-val="masuk" aria-pressed="${m.tipe === 'masuk'}"><span class="inline-flex items-center gap-1.5">${ic('masuk', 'w-3.5 h-3.5')}Uang masuk</span></button><button data-m="tipe" data-val="keluar" aria-pressed="${m.tipe === 'keluar'}"><span class="inline-flex items-center gap-1.5">${ic('keluar', 'w-3.5 h-3.5')}Uang keluar</span></button></div>
    <div class="text-center"><label for="m-nominal" class="text-[13px] font-semibold text-t2">Nominal</label>
      <div class="flex items-center justify-center gap-2"><span class="text-2xl font-semibold text-t2">Rp</span>
      <input id="m-nominal" inputmode="numeric" size="${Math.max(1, (nominal ? num(nominal) : '').length)}" class="bg-transparent text-[44px] font-bold tracking-tight outline-none border-b-2 border-transparent focus:border-[var(--ink)] mono" value="${nominal ? num(nominal) : ''}" placeholder="0" data-m-input="nominal" autocomplete="off"></div>
      ${pilihBarang && m.items.length ? `<p class="mono text-[11px] text-t2">${m.manual ? 'diubah manual' : 'terisi otomatis dari barang'}</p>` : ''}</div>
    <div><p class="lbl text-t2">Kategori</p><div class="flex flex-wrap gap-2">${kategori.map((k) => `<button class="chip" data-m="kategori" data-val="${k}" aria-pressed="${m.kategori === k}">${k}</button>`).join('')}</div></div>
    <div><p class="lbl text-t2">Dibayar lewat</p><div class="flex flex-wrap gap-2">${metode.map((a) => `<button class="chip" data-m="metode" data-val="${esc(a)}" aria-pressed="${m.metode === a}">${esc(a)}</button>`).join('')}</div></div>
    ${pilihBarang ? `<div><p class="lbl text-t2">${m.kategori === 'Beli stok' ? 'Barang dibeli' : 'Barang terjual'}</p>
      <div class="flex flex-col gap-2">${m.items.map((it, i) => { const b = K.cari(d, it.id); return `<div class="tile raised !shadow-none flex items-center gap-3 p-3">
        <span class="flex-1 min-w-0"><b class="block text-sm truncate">${esc(b.nama)}</b><span class="mono text-[11px] text-t2">${qtyFmt(it.qty)} × ${num(it.harga)}${K.pakaiResep(d, b) ? ' · pakai resep' : ` · stok ${qtyFmt(b.stok)}`}</span></span>
        <input class="input !w-20 !min-h-9 text-center mono" type="number" min="0.01" step="any" value="${it.qty}" data-item-qty="${i}" aria-label="Jumlah ${esc(b.nama)}">
        <button class="btn btn-icon !min-h-9 !w-9 text-t2" data-m="hapus-item" data-val="${i}" aria-label="Hapus ${esc(b.nama)}">${ic('x', 'w-4 h-4')}</button></div>`; }).join('')}
        ${kandidat.length ? `<select class="input text-sm" data-tambah-item aria-label="Tambah barang"><option value="">+ Tambah barang</option>${kandidat.map((b) => `<option value="${b.id}">${esc(b.nama)}${K.pakaiResep(d, b) ? '' : ` (stok ${qtyFmt(b.stok)})`}</option>`).join('')}</select>` : '<p class="text-sm text-t2">Belum ada barang. Tambahkan di halaman Stok.</p>'}
      </div></div>` : ''}
    <div><label class="lbl text-t2" for="m-cat">Catatan <span class="font-normal">(opsional)</span></label><input id="m-cat" class="input" maxlength="80" placeholder="mis. pesanan Pak RT" value="${esc(m.catatan)}" data-m-input="catatan"></div>
    ${m.error ? `<p class="text-sm font-bold text-neg" role="alert">${esc(m.error)}</p>` : ''}
    <button class="btn btn-primary min-h-[52px] text-base" data-act="simpan-trx">Simpan${nominal ? ' · ' + rp(nominal) : ''}</button>
    <p class="text-xs text-t2 text-center -mt-3">Kas${d.fitur.stok ? ', stok,' : ''} dan laba ikut diperbarui</p>
  </div>`;
}

// ---------- Modal: barang ----------
function bukaBarang(id) {
  const b = id ? K.cari(d, id) : null;
  modal = { jenis: 'barang', id, data: b ? JSON.parse(JSON.stringify(b)) : { nama: '', sku: '', kategori: '', satuan: 'pcs', stok: 0, min: 0, modal: 0, jual: 0, resep: [] }, error: '' };
  modal.data.resep ||= [];
  modal.pakaiResep = modal.data.resep.length > 0;
  renderModal(true);
}
function vBarang() {
  const m = modal; const b = m.data;
  const bahan = d.barang.filter((x) => x.id !== m.id && !(x.resep && x.resep.length));
  const f = (key, label, type = 'text', extra = '') => `<div><label class="lbl text-t2" for="b-${key}">${label}</label><input id="b-${key}" class="input" type="${type}" value="${esc(b[key])}" data-b="${key}" ${extra}></div>`;
  return `<form class="flex flex-col gap-4" data-form="barang">
    ${f('nama', 'Nama barang', 'text', 'required maxlength="60"')}
    <div class="grid grid-cols-3 gap-3">${f('sku', 'SKU', 'text', 'maxlength="20"')}${f('kategori', 'Kategori', 'text', 'maxlength="30" list="kat-list"')}${f('satuan', 'Satuan', 'text', 'maxlength="12"')}</div>
    <datalist id="kat-list">${[...new Set(d.barang.map((x) => x.kategori).filter(Boolean))].map((k) => `<option value="${esc(k)}">`).join('')}</datalist>
    ${d.fitur.hpp ? `<label class="flex items-center gap-3 text-sm font-bold"><button type="button" class="switch" role="switch" aria-checked="${m.pakaiResep}" data-act="toggle-resep"><span></span></button>Menu dengan resep (stok diambil dari bahan)</label>` : ''}
    ${m.pakaiResep ? `<div class="tile !shadow-none p-3 flex flex-col gap-2"><p class="lbl text-t2 !mb-0">Resep per 1 ${esc(b.satuan || 'porsi')}</p>
      ${b.resep.map((r, i) => `<div class="flex gap-2 items-center"><select class="input text-sm" data-resep-id="${i}" aria-label="Bahan">${bahan.map((x) => `<option value="${x.id}" ${x.id === r.id ? 'selected' : ''}>${esc(x.nama)} (${esc(x.satuan)})</option>`).join('')}</select>
        <input class="input !w-24 mono" type="number" step="any" min="0" value="${r.qty}" data-resep-qty="${i}" aria-label="Jumlah bahan"><button type="button" class="btn btn-icon !w-11 shrink-0" data-act="resep-hapus" data-val="${i}" aria-label="Hapus bahan">${ic('x', 'w-4 h-4')}</button></div>`).join('')}
      ${bahan.length ? `<button type="button" class="btn text-sm" data-act="resep-tambah">${ic('plus', 'w-4 h-4')}Tambah bahan</button>` : '<p class="text-sm text-t2">Tambahkan bahan sebagai barang biasa dulu.</p>'}
      <p class="mono text-xs text-t2">HPP per ${esc(b.satuan || 'porsi')}: ${rp(K.modalUnit({ ...d, barang: d.barang }, { ...b, resep: b.resep }))}</p></div>`
      : `<div class="grid grid-cols-2 gap-3">${f('stok', m.id ? 'Stok sekarang' : 'Stok awal', 'number', 'step="any" min="0"')}${f('min', 'Stok minimum', 'number', 'step="any" min="0"')}</div>
         ${f('modal', 'Harga modal per satuan (Rp)', 'number', 'min="0"')}`}
    ${f('jual', 'Harga jual (Rp)', 'number', 'min="0"')}
    ${m.error ? `<p class="text-sm font-bold text-neg" role="alert">${esc(m.error)}</p>` : ''}
    <div class="flex gap-2">${m.id ? `<button type="button" class="btn btn-danger" data-act="barang-hapus">${ic('trash', 'w-4 h-4')}Hapus</button>` : ''}<button class="btn btn-primary flex-1 min-h-[52px]">Simpan barang</button></div>
  </form>`;
}

function renderModal(baru = false) {
  const el = $('#modal');
  if (!modal) { el.innerHTML = ''; document.body.style.overflow = ''; return; }
  const judul = modal.jenis === 'catat' ? 'Catat transaksi' : modal.id ? 'Ubah barang' : 'Tambah barang';
  const isi = modal.jenis === 'catat' ? vCatat() : vBarang();
  const fokus = document.activeElement?.dataset?.mInput;
  el.innerHTML = `<div class="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/40" data-act="tutup-bg">
    <div class="bg-bg w-full sm:max-w-[480px] max-h-[94vh] overflow-y-auto rounded-t-[28px] sm:rounded-[24px] p-4 sm:p-6 pb-8" role="dialog" aria-modal="true" aria-labelledby="modal-judul" data-panel>
      <div class="flex items-center gap-3 mb-5"><button class="btn btn-icon" data-act="tutup" aria-label="Tutup">${ic('x', 'w-4 h-4')}</button><h2 id="modal-judul" class="flex-1 text-center text-lg font-bold pr-11">${judul}</h2></div>
      ${isi}</div></div>`;
  document.body.style.overflow = 'hidden';
  if (baru) {
    gerak(() => gsap.from('[data-panel]', { y: 24, opacity: 0, duration: 0.3, ease: 'power2.out' }));
    $(modal.jenis === 'catat' ? '#m-nominal' : '#b-nama')?.focus();
  } else if (fokus) $(`[data-m-input="${fokus}"]`)?.focus();
}
const tutupModal = () => { modal = null; renderModal(); };

// ---------- render & animasi ----------
const kurangiGerak = matchMedia('(prefers-reduced-motion: reduce)');
const gerak = (fn) => { if (window.gsap && !kurangiGerak.matches) fn(); };

function render(anim = false) {
  terapkanTema();
  const app = $('#app');
  if (!d.profil) { app.innerHTML = vOnboarding(); return; }
  let r = rute();
  if (!boleh(r)) { location.hash = '#/beranda'; return; }
  const V = { beranda: vBeranda, kas: vKas, stok: vStok, laba: vLaba, pajak: vPajak, pengaturan: vPengaturan };
  const scroll = $('#main')?.scrollTop || 0;
  app.innerHTML = shell(V[r]());
  document.title = `${NAV.find((n) => n[0] === r)?.[1] || 'Pengaturan'} · Komalima`;
  if (anim) {
    window.scrollTo(0, 0);
    gerak(() => gsap.from('[data-in]', { y: 12, opacity: 0, duration: 0.4, stagger: 0.04, ease: 'power2.out', clearProps: 'all' }));
    const el = $('[data-angka]');
    if (el) gerak(() => { const o = { v: 0 }; gsap.to(o, { v: Number(el.dataset.angka), duration: 0.8, ease: 'power2.out', onUpdate: () => (el.textContent = rp(o.v)) }); });
  } else if ($('#main')) $('#main').scrollTop = scroll;
}

function unduh(nama, isi, tipe) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([isi], { type: tipe }));
  a.download = nama;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const sel = (v) => `"${String(v).replace(/"/g, '""')}"`;
const csv = (rows) => '\uFEFF' + rows.map((r) => r.map(sel).join(';')).join('\r\n');

// ---------- aksi ----------
const AKSI = {
  catat: bukaCatat,
  tutup: tutupModal,
  'tutup-bg': (el, e) => { if (e.target === el) tutupModal(); },
  'simpan-trx': () => {
    const m = modal;
    const pakaiBarang = butuhBarang(m);
    const nominal = pakaiBarang && m.items.length && !m.manual ? hitungNominal(m) : Number(String(m.nominal).replace(/\D/g, ''));
    const err = K.tambahTrx(d, { tipe: m.tipe, kategori: m.kategori, metode: m.metode, nominal, catatan: m.catatan.trim(), items: pakaiBarang ? m.items : [] });
    if (err) { m.error = err; return renderModal(); }
    simpan(); tutupModal(); render(); toast('Transaksi tersimpan');
  },
  'hapus-trx': (el) => {
    if (!confirm('Hapus transaksi ini? Stok yang terkait akan dikembalikan.')) return;
    K.hapusTrx(d, el.dataset.id); simpan(); render(); toast('Transaksi dihapus');
  },
  'barang-baru': () => bukaBarang(null),
  'barang-edit': (el) => bukaBarang(el.dataset.id),
  'barang-hapus': () => {
    const b = K.cari(d, modal.id);
    if (d.barang.some((x) => x.resep?.some((r) => r.id === b.id))) { modal.error = 'Barang ini dipakai di resep menu lain.'; return renderModal(); }
    if (!confirm(`Hapus ${b.nama}? Riwayat transaksinya tetap ada.`)) return;
    d.barang = d.barang.filter((x) => x.id !== b.id); simpan(); tutupModal(); render(); toast('Barang dihapus');
  },
  'toggle-resep': () => { bacaFormBarang(); modal.pakaiResep = !modal.pakaiResep; renderModal(); },
  'resep-tambah': () => { bacaFormBarang(); const bahan = d.barang.find((x) => x.id !== modal.id && !(x.resep && x.resep.length)); modal.data.resep.push({ id: bahan.id, qty: 1 }); renderModal(); },
  'resep-hapus': (el) => { bacaFormBarang(); modal.data.resep.splice(Number(el.dataset.val), 1); renderModal(); },
  fitur: (el) => { const k = el.dataset.k; d.fitur[k] = !d.fitur[k]; if (k === 'stok' && !d.fitur.stok) d.fitur.hpp = false; simpan(); render(); },
  tema: (el) => { d.tema = el.dataset.val; simpan(); render(); },
  'hapus-akun': (el) => { d.akun = d.akun.filter((a) => a !== el.dataset.val); simpan(); render(); },
  setor: (el) => {
    const b = el.dataset.bulan;
    if (d.setor[b]) delete d.setor[b]; else d.setor[b] = hariIni();
    simpan(); render(); toast(d.setor[b] ? `PPh ${namaBulan(b)} ditandai sudah setor` : 'Tanda setor dibatalkan');
  },
  cetak: () => window.print(),
  cadangan: () => unduh(`komalima-cadangan-${hariIni()}.json`, JSON.stringify(d), 'application/json'),
  csv: () => unduh(`komalima-transaksi-${hariIni()}.csv`, csv([['Tanggal', 'Jam', 'Tipe', 'Kategori', 'Dibayar lewat', 'Keterangan', 'Nominal'],
    ...[...d.trx].sort((a, b) => a.tgl.localeCompare(b.tgl)).map((t) => [t.tgl.slice(0, 10), t.tgl.slice(11), t.tipe, t.kategori, t.metode, ketTrx(t), (t.tipe === 'masuk' ? 1 : -1) * t.nominal])]), 'text/csv'),
  'csv-pajak': () => {
    const th = ui.pajakTahun || bulanIni().slice(0, 4);
    const rows = Array.from({ length: 12 }, (_, i) => `${th}-${K.pad(i + 1)}`).map((b) => { const o = K.omzetBulan(d, b); return [namaBulan(b), o, K.pph(o), d.setor[b] ? 'Lunas ' + d.setor[b] : '']; });
    unduh(`komalima-pajak-${th}.csv`, csv([['Bulan', 'Omzet', 'PPh 0,5%', 'Status'], ...rows]), 'text/csv');
  },
  reset: () => {
    if (!confirm('Hapus semua data Komalima di perangkat ini? Ini tidak bisa dibatalkan. Unduh cadangan dulu kalau perlu.')) return;
    S.removeItem(K.KEY); d = K.muat(S); location.hash = ''; render();
  },
  'onb-tab': (el) => { ui.onbTab = el.dataset.val; render(); },
  'onb-jenis': (el) => { ui.onbJenis = el.dataset.val; const nama = $('#o-nama')?.value, kota = $('#o-kota')?.value; render(); if ($('#o-nama')) { $('#o-nama').value = nama || ''; $('#o-kota').value = kota || ''; } },
  demo: () => { d = buatDemo(); simpan(); location.hash = '#/beranda'; render(true); toast('Data contoh Kopi Senja dimuat'); },
};

function bacaFormBarang() {
  document.querySelectorAll('[data-b]').forEach((i) => (modal.data[i.dataset.b] = i.type === 'number' ? Number(i.value) : i.value));
  document.querySelectorAll('[data-resep-id]').forEach((s) => (modal.data.resep[s.dataset.resepId].id = s.value));
  document.querySelectorAll('[data-resep-qty]').forEach((s) => (modal.data.resep[s.dataset.resepQty].qty = Number(s.value)));
}

document.addEventListener('click', (e) => {
  const go = e.target.closest('[data-go]');
  if (go) { location.hash = '#/' + go.dataset.go; return; }
  const set = e.target.closest('button[data-set]');
  if (set) { ui[set.dataset.set] = set.dataset.val; return set.dataset.set === 'stokFilter' ? render() : render(); }
  const mb = e.target.closest('[data-m]');
  if (mb && modal) {
    const { m: k, val } = mb.dataset;
    if (k === 'hapus-item') modal.items.splice(Number(val), 1);
    else {
      modal[k] = val;
      if (k === 'tipe') { modal.kategori = K.KATEGORI[val][0]; modal.items = []; modal.manual = false; if (modal.metode === 'Utang') modal.metode = d.akun[0]; }
      if (k === 'kategori') { modal.items = []; modal.manual = false; if (modal.metode === 'Utang' && val !== 'Penjualan') modal.metode = d.akun[0]; }
    }
    modal.error = '';
    return renderModal();
  }
  const a = e.target.closest('[data-act]');
  if (a && AKSI[a.dataset.act]) AKSI[a.dataset.act](a, e);
});

document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.dataset.mInput && modal) {
    if (t.dataset.mInput === 'nominal') {
      const angka = t.value.replace(/\D/g, '');
      modal.nominal = angka; modal.manual = true;
      t.value = angka ? num(Number(angka)) : '';
      t.size = Math.max(1, t.value.length);
    } else modal[t.dataset.mInput] = t.value;
  }
  if (t.dataset.cari !== undefined) { ui.stokCari = t.value; $('#stok-list').innerHTML = daftarStok(); }
});

document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.matches('select[data-set]')) { ui[t.dataset.set] = t.value; render(); }
  if (t.dataset.profil) { const v = t.value.trim(); if (t.dataset.profil !== 'nama' || v) { d.profil[t.dataset.profil] = v; simpan(); render(); toast('Profil disimpan'); } }
  if (t.dataset.itemQty !== undefined && modal) { modal.items[Number(t.dataset.itemQty)].qty = Math.max(0.01, Number(t.value) || 1); modal.manual = false; renderModal(); }
  if (t.dataset.tambahItem !== undefined && modal && t.value) {
    const b = K.cari(d, t.value);
    const ada = modal.items.find((it) => it.id === b.id);
    if (ada) ada.qty += 1; else modal.items.push({ id: b.id, qty: 1, harga: modal.kategori === 'Beli stok' ? b.modal : b.jual });
    modal.manual = false; renderModal();
  }
  if (t.dataset.pulihkan !== undefined && t.files[0]) {
    t.files[0].text().then((teks) => {
      try {
        const x = JSON.parse(teks);
        if (!x || !Array.isArray(x.trx) || !Array.isArray(x.barang) || !x.profil) throw new Error();
        S.setItem(K.KEY, JSON.stringify(x)); d = K.muat(S); location.hash = '#/beranda'; render(true); toast('Data berhasil dipulihkan');
      } catch { toast('File bukan cadangan Komalima'); }
    });
  }
});

document.addEventListener('submit', (e) => {
  const f = e.target;
  e.preventDefault();
  if (f.dataset.form === 'daftar') {
    const nama = f.nama.value.trim();
    if (!nama) return;
    d = K.kosong();
    d.profil = { nama, jenis: ui.onbJenis, kota: f.kota.value.trim() };
    if (ui.onbJenis !== 'kopi') d.fitur.hpp = false;
    if (ui.onbJenis === 'warung') d.fitur.utang = true;
    simpan(); location.hash = '#/beranda'; render(true); toast(`Selamat datang, ${nama}`);
  }
  if (f.dataset.form === 'akun') {
    const v = f.akun.value.trim();
    if (v && v !== 'Utang' && !d.akun.includes(v)) { d.akun.push(v); simpan(); render(); }
  }
  if (f.dataset.form === 'barang') {
    bacaFormBarang();
    const b = modal.data;
    b.nama = b.nama.trim();
    if (!b.nama) { modal.error = 'Nama barang wajib diisi'; return renderModal(); }
    if (modal.pakaiResep && !b.resep.length) { modal.error = 'Tambahkan minimal satu bahan resep'; return renderModal(); }
    if ([b.stok, b.min, b.modal, b.jual].some((n) => Number.isNaN(n) || n < 0)) { modal.error = 'Angka tidak boleh minus'; return renderModal(); }
    if (!modal.pakaiResep) b.resep = [];
    if (modal.id) Object.assign(K.cari(d, modal.id), b);
    else d.barang.push({ ...b, id: K.id(), sku: b.sku || b.nama.slice(0, 3).toUpperCase() + '-' + String(d.barang.length + 1).padStart(3, '0') });
    simpan(); tutupModal(); render(); toast('Barang disimpan');
  }
});

document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal) tutupModal(); });
window.addEventListener('hashchange', () => render(true));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => d.tema === 'sistem' && terapkanTema());
render(true);
