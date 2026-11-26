# DompetKeluarga — Situs Anggaran Rumah Tangga

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/maknying/best-household-budget-site-20261126/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/maknying/best-household-budget-site-20261126/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**DompetKeluarga** adalah situs anggaran rumah tangga berbahasa Indonesia untuk keluarga Budi & Sari — lengkap dengan data realistis bulan November 2026. Semua berjalan dari file statis, tanpa request jaringan apa pun, dan perubahan pengguna tersimpan di perangkat (localStorage).

## Yang bisa dilakukan

- **Dashboard** — ringkasan pemasukan, pengeluaran, saldo, dan sisa anggaran bulan ini, plus grafik donat pengeluaran per kategori dan 5 transaksi terbaru.
- **Transaksi** — 32 transaksi realistis (gaji, belanja pasar, listrik, SPP, transport, dan lainnya). Bisa tambah transaksi baru, hapus, dan filter per kategori.
- **Anggaran** — batas belanja bulanan per kategori (Makanan, Transport, Tagihan, Pendidikan, Hiburan, Kesehatan, Tabungan) dengan progress bar vs realisasi — termasuk kategori yang sudah lewat batas.
- **Tujuan Tabungan** — Dana Darurat, Liburan ke Bali, dan DP Rumah, masing-masing dengan progress dan tombol tambah dana yang benar-benar menambah saldo.
- **Laporan** — perbandingan bulan ini vs bulan lalu (pemasukan, pengeluaran, saldo, dan tiap kategori) dalam grafik batang dan tabel.

## Run it

```sh
node serve.ts
```

Lalu buka http://localhost:8080 di browser desktop atau HP. Tidak ada build step dan tidak ada dependensi.

## Struktur

- `app/` — situsnya: `index.html`, `style.css`, `main.js`, `data.js`
- `main.ts` — program penyerahan (Node 22, stdlib saja): menyalin `app/` + `screenshots/` ke direktori keluaran dan menulis `dossier.json`
- `screenshots/` — tangkapan layar asli situs ini
- `vendor/makefun-frontend.ts` — library make.fun dari kit (tidak diubah)

<sub>Entered on [make.fun](https://make.fun/?ref=e46qnd9x&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
