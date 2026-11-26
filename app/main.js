// DompetKeluarga — logika aplikasi anggaran rumah tangga.
// Satu halaman, lima bagian yang diganti lewat hash (#/dashboard, #/transaksi,
// #/anggaran, #/tujuan, #/laporan). Semua angka dihitung dari data.js; perubahan
// pengguna (tambah/hapus transaksi, tambah dana tujuan) disimpan di localStorage.

import { FAMILY, CATEGORIES, BUDGETS, TRANSACTIONS, PREV_MONTH, GOALS, TIPS } from './data.js';

const STORE_KEY = 'dompetkeluarga-v1';

// ---------- penyimpanan ----------

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return { txs: TRANSACTIONS.slice(), goals: GOALS.map((g) => ({ ...g })) };
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.txs) || !Array.isArray(parsed.goals)) throw new Error('bad state');
    return parsed;
  } catch {
    return { txs: TRANSACTIONS.slice(), goals: GOALS.map((g) => ({ ...g })) };
  }
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

let state = loadState();

// ---------- util ----------

const rupiah = (n) =>
  'Rp' + Math.abs(Math.round(n)).toLocaleString('id-ID');

const signedRupiah = (n) => (n < 0 ? '−' + rupiah(n) : '+' + rupiah(n));

const pct = (n) => Math.round(n * 100) + '%';

function catOf(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 2];
}

function fmtDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function totals(txs) {
  let income = 0;
  let expense = 0;
  const byCat = {};
  for (const t of txs) {
    if (t.amount >= 0) income += t.amount;
    else {
      expense += -t.amount;
      byCat[t.category] = (byCat[t.category] || 0) + -t.amount;
    }
  }
  return { income, expense, balance: income - expense, byCat };
}

// ---------- grafik SVG ----------

function donutSVG(byCat) {
  const cats = CATEGORIES.filter((c) => c.id !== 'pemasukan' && (byCat[c.id] || 0) > 0);
  const total = cats.reduce((s, c) => s + (byCat[c.id] || 0), 0) || 1;
  const R = 70;
  const C = 2 * Math.PI * R;
  let offset = 0;
  const rings = cats
    .map((c) => {
      const frac = (byCat[c.id] || 0) / total;
      const len = frac * C;
      const dash = `${Math.max(len - 2, 1)} ${C - Math.max(len - 2, 1)}`;
      const out = `<circle r="${R}" cx="100" cy="100" fill="none" stroke="${c.color}" stroke-width="26" stroke-dasharray="${dash}" stroke-dashoffset="${-offset}" />`;
      offset += len;
      return out;
    })
    .join('');
  const legend = cats
    .map(
      (c) =>
        `<li><span class="dot" style="background:${c.color}"></span>${c.label}<b>${pct((byCat[c.id] || 0) / total)}</b></li>`,
    )
    .join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 200 200" role="img" aria-label="Donat pengeluaran per kategori">${rings}<text x="100" y="96" text-anchor="middle" class="donut-total">${rupiah(total)}</text><text x="100" y="116" text-anchor="middle" class="donut-sub">total belanja</text></svg><ul class="legend">${legend}</ul></div>`;
}

function barsSVG(byCat) {
  const cats = CATEGORIES.filter((c) => c.id !== 'pemasukan');
  const max = Math.max(...cats.map((c) => byCat[c.id] || 0), 1);
  return cats
    .map((c) => {
      const v = byCat[c.id] || 0;
      const w = Math.max((v / max) * 100, v > 0 ? 2 : 0);
      return `<div class="bar-row"><span class="bar-label">${c.label}</span><div class="bar-track"><div class="bar-fill" style="width:${w}%;background:${c.color}"></div></div><span class="bar-val">${v ? rupiah(v) : '—'}</span></div>`;
    })
    .join('');
}

// ---------- tampilan tiap bagian ----------

function viewDashboard() {
  const t = totals(state.txs);
  const budgetTotal = BUDGETS.reduce((s, b) => s + b.limit, 0);
  const left = budgetTotal - t.expense;
  const tip = TIPS[new Date().getDate() % TIPS.length];
  const recent = state.txs.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
  return `
  <section class="hero">
    <div>
      <p class="eyebrow">${FAMILY.month} · ${FAMILY.name}</p>
      <h1>Uang keluarga, terkendali.</h1>
      <p class="lede">Pemasukan, belanja, anggaran, dan tabungan dalam satu tempat — tanpa spreadsheet, tanpa ribet.</p>
    </div>
    <div class="hero-card">
      <span class="hero-card-label">Sisa anggaran bulan ini</span>
      <strong class="hero-card-value">${rupiah(left)}</strong>
      <span class="hero-card-sub">dari total anggaran ${rupiah(budgetTotal)}</span>
    </div>
  </section>
  <div class="kpi-grid">
    <article class="kpi"><span class="kpi-label">Pemasukan</span><strong class="kpi-val in">${rupiah(t.income)}</strong><span class="kpi-sub">gaji + freelance</span></article>
    <article class="kpi"><span class="kpi-label">Pengeluaran</span><strong class="kpi-val out">${rupiah(t.expense)}</strong><span class="kpi-sub">${state.txs.filter((x) => x.amount < 0).length} transaksi</span></article>
    <article class="kpi"><span class="kpi-label">Saldo</span><strong class="kpi-val">${rupiah(t.balance)}</strong><span class="kpi-sub">pemasukan − pengeluaran</span></article>
    <article class="kpi"><span class="kpi-label">Tingkat hemat</span><strong class="kpi-val">${pct(t.income ? t.balance / t.income : 0)}</strong><span class="kpi-sub">dari pemasukan tersisa</span></article>
  </div>
  <div class="two-col">
    <article class="card">
      <h2>Pengeluaran per kategori</h2>
      ${donutSVG(t.byCat)}
    </article>
    <article class="card">
      <h2>Transaksi terbaru</h2>
      <ul class="tx-list compact">
        ${recent.map(txRow).join('')}
      </ul>
      <a class="btn ghost" href="#/transaksi">Lihat semua transaksi →</a>
    </article>
  </div>
  <article class="card tip-card">
    <h2>💡 Tips hemat minggu ini</h2>
    <p>${tip}</p>
  </article>`;
}

function txRow(t) {
  const c = catOf(t.category);
  return `<li class="tx-row">
    <span class="tx-icon" style="background:${c.color}22">${c.icon}</span>
    <span class="tx-main"><b>${t.desc}</b><small>${fmtDate(t.date)} · ${c.label}</small></span>
    <span class="tx-amt ${t.amount < 0 ? 'out' : 'in'}">${signedRupiah(t.amount)}</span>
    <button class="tx-del" data-del="${t.id}" title="Hapus transaksi" aria-label="Hapus ${t.desc}">✕</button>
  </li>`;
}

function viewTransactions(filter) {
  const list = state.txs
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .filter((t) => filter === 'semua' || t.category === filter);
  const options = CATEGORIES.map(
    (c) => `<option value="${c.id}" ${filter === c.id ? 'selected' : ''}>${c.icon} ${c.label}</option>`,
  ).join('');
  return `
  <section class="page-head">
    <div><h1>Transaksi</h1><p class="lede">${list.length} transaksi ditampilkan · ${FAMILY.month}</p></div>
  </section>
  <article class="card">
    <form id="add-tx" class="add-form">
      <h2>Tambah transaksi</h2>
      <div class="form-grid">
        <label>Deskripsi<input name="desc" required maxlength="80" placeholder="cth. Belanja sayur di pasar"></label>
        <label>Jumlah (Rp)<input name="amount" type="number" min="1000" step="500" required placeholder="150000"></label>
        <label>Jenis<select name="kind"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select></label>
        <label>Kategori<select name="category">${CATEGORIES.filter((c) => c.id !== 'pemasukan').map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select></label>
        <label>Tanggal<input name="date" type="date" value="2026-11-27" required></label>
        <button class="btn primary" type="submit">+ Simpan transaksi</button>
      </div>
      <p class="form-note">Transaksi tersimpan di perangkat ini (localStorage) dan ikut dihitung di semua halaman.</p>
    </form>
  </article>
  <article class="card">
    <div class="filter-row">
      <label for="cat-filter">Filter kategori:</label>
      <select id="cat-filter">${'<option value="semua">Semua kategori</option>'}${options}</select>
    </div>
    <ul class="tx-list">${list.length ? list.map(txRow).join('') : '<li class="empty">Tidak ada transaksi pada kategori ini.</li>'}</ul>
  </article>`;
}

function viewBudget() {
  const t = totals(state.txs);
  const totalLimit = BUDGETS.reduce((s, b) => s + b.limit, 0);
  const rows = BUDGETS.map((b) => {
    const c = catOf(b.category);
    const spent = t.byCat[b.category] || 0;
    const ratio = spent / b.limit;
    const cls = ratio > 1 ? 'over' : ratio > 0.85 ? 'warn' : 'ok';
    const note = ratio > 1 ? `Lewat ${rupiah(spent - b.limit)}` : `Sisa ${rupiah(b.limit - spent)}`;
    return `<article class="budget-row">
      <div class="budget-head"><span class="tx-icon" style="background:${c.color}22">${c.icon}</span><b>${c.label}</b><span class="budget-nums">${rupiah(spent)} / ${rupiah(b.limit)}</span></div>
      <div class="progress"><div class="progress-fill ${cls}" style="width:${Math.min(ratio * 100, 100)}%"></div></div>
      <div class="budget-foot"><span>${pct(ratio)} terpakai</span><span class="${cls}">${note}</span></div>
    </article>`;
  }).join('');
  return `
  <section class="page-head"><div><h1>Anggaran Bulanan</h1><p class="lede">Batas belanja per kategori · ${FAMILY.month}</p></div></section>
  <div class="kpi-grid">
    <article class="kpi"><span class="kpi-label">Total anggaran</span><strong class="kpi-val">${rupiah(totalLimit)}</strong></article>
    <article class="kpi"><span class="kpi-label">Sudah terpakai</span><strong class="kpi-val out">${rupiah(t.expense)}</strong></article>
    <article class="kpi"><span class="kpi-label">Sisa anggaran</span><strong class="kpi-val">${rupiah(totalLimit - t.expense)}</strong></article>
  </div>
  <article class="card budget-card">${rows}</article>
  <p class="hint">Anggaran Makanan sudah lewat batas — coba masak di rumah dan kurangi jajan minggu ini.</p>`;
}

function viewGoals() {
  const cards = state.goals
    .map((g) => {
      const ratio = g.saved / g.target;
      return `<article class="card goal-card">
      <div class="goal-head"><span class="goal-icon">${g.icon}</span><div><h2>${g.name}</h2><p>${g.desc}</p></div></div>
      <div class="progress big"><div class="progress-fill ok" style="width:${Math.min(ratio * 100, 100)}%"></div></div>
      <div class="goal-nums"><strong>${rupiah(g.saved)}</strong><span>dari ${rupiah(g.target)} · ${pct(ratio)}</span></div>
      <form class="goal-form" data-goal="${g.id}">
        <label>Tambah dana (Rp)<input name="amount" type="number" min="1000" step="1000" required placeholder="100000"></label>
        <button class="btn primary" type="submit">+ Tambah dana</button>
      </form>
    </article>`;
    })
    .join('');
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <section class="page-head"><div><h1>Tujuan Tabungan</h1><p class="lede">${rupiah(totalSaved)} terkumpul dari target ${rupiah(totalTarget)}</p></div></section>
  <div class="goal-grid">${cards}</div>`;
}

function viewReport() {
  const t = totals(state.txs);
  const diff = (a, b) => a - b;
  const arrow = (d, goodWhenUp) => {
    if (d === 0) return '<span class="flat">→ sama</span>';
    const up = d > 0;
    const good = up === goodWhenUp;
    return `<span class="${good ? 'good' : 'bad'}">${up ? '▲' : '▼'} ${rupiah(Math.abs(d))}</span>`;
  };
  const rows = CATEGORIES.filter((c) => c.id !== 'pemasukan')
    .map((c) => {
      const now = t.byCat[c.id] || 0;
      const prev = PREV_MONTH.byCategory[c.id] || 0;
      const d = now - prev;
      return `<tr><td><span class="dot" style="background:${c.color}"></span> ${c.label}</td><td>${rupiah(now)}</td><td>${rupiah(prev)}</td><td>${d === 0 ? '—' : (d > 0 ? '+' : '−') + rupiah(Math.abs(d))}</td></tr>`;
    })
    .join('');
  return `
  <section class="page-head"><div><h1>Laporan Bulanan</h1><p class="lede">${FAMILY.monthLabel} dibandingkan ${FAMILY.prevMonthLabel}</p></div></section>
  <div class="kpi-grid three">
    <article class="kpi"><span class="kpi-label">Pemasukan ${FAMILY.monthLabel} vs ${FAMILY.prevMonthLabel}</span><strong class="kpi-val">${rupiah(t.income)}</strong><span class="kpi-sub">bulan lalu ${rupiah(PREV_MONTH.income)} · ${arrow(diff(t.income, PREV_MONTH.income), true)}</span></article>
    <article class="kpi"><span class="kpi-label">Pengeluaran ${FAMILY.monthLabel} vs ${FAMILY.prevMonthLabel}</span><strong class="kpi-val out">${rupiah(t.expense)}</strong><span class="kpi-sub">bulan lalu ${rupiah(PREV_MONTH.expense)} · ${arrow(diff(t.expense, PREV_MONTH.expense), false)}</span></article>
    <article class="kpi"><span class="kpi-label">Saldo ${FAMILY.monthLabel} vs ${FAMILY.prevMonthLabel}</span><strong class="kpi-val">${rupiah(t.balance)}</strong><span class="kpi-sub">bulan lalu ${rupiah(PREV_MONTH.income - PREV_MONTH.expense)} · ${arrow(diff(t.balance, PREV_MONTH.income - PREV_MONTH.expense), true)}</span></article>
  </div>
  <article class="card">
    <h2>Pengeluaran per kategori — bulan ini vs bulan lalu</h2>
    ${barsSVG(t.byCat)}
  </article>
  <article class="card">
    <h2>Tabel perbandingan</h2>
    <table class="report-table">
      <thead><tr><th>Kategori</th><th>${FAMILY.monthLabel}</th><th>${FAMILY.prevMonthLabel}</th><th>Selisih</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="hint">Kesimpulan: pengeluaran naik ${rupiah(t.expense - PREV_MONTH.expense)} dibanding bulan lalu, paling besar dari Makanan (+${rupiah((t.byCat.makanan || 0) - PREV_MONTH.byCategory.makanan)}). Pemasukan naik berkat freelance Sari, jadi saldo tetap tumbuh.</p>
  </article>`;
}

// ---------- router & wiring ----------

const VIEWS = {
  '/dashboard': viewDashboard,
  '/transaksi': () => viewTransactions(currentFilter),
  '/anggaran': viewBudget,
  '/tujuan': viewGoals,
  '/laporan': viewReport,
};

let currentFilter = 'semua';

function render() {
  const hash = location.hash || '#/dashboard';
  const path = hash.replace(/^#/, '');
  const view = VIEWS[path] || VIEWS['/dashboard'];
  document.getElementById('view').innerHTML = view();
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + (VIEWS[path] ? path : '/dashboard'));
  });
  wireView();
  window.scrollTo(0, 0);
}

function wireView() {
  const form = document.getElementById('add-tx');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const amount = Math.abs(Number(data.get('amount') || 0));
      if (!amount) return;
      const kind = data.get('kind');
      state.txs.push({
        id: 'u' + Date.now(),
        date: String(data.get('date') || '2026-11-27'),
        desc: String(data.get('desc') || '').trim() || 'Transaksi baru',
        category: kind === 'in' ? 'pemasukan' : String(data.get('category')),
        amount: kind === 'in' ? amount : -amount,
      });
      saveState();
      render();
    });
  }
  const filter = document.getElementById('cat-filter');
  if (filter) {
    filter.addEventListener('change', () => {
      currentFilter = filter.value;
      render();
    });
  }
  document.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.txs = state.txs.filter((t) => t.id !== btn.dataset.del);
      saveState();
      render();
    });
  });
  document.querySelectorAll('.goal-form').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = Math.abs(Number(new FormData(f).get('amount') || 0));
      if (!amount) return;
      const goal = state.goals.find((g) => g.id === f.dataset.goal);
      if (goal) goal.saved += amount;
      saveState();
      render();
    });
  });
  const resetBtn = document.getElementById('reset-data');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      localStorage.removeItem(STORE_KEY);
      state = loadState();
      render();
    });
  }
}

window.addEventListener('hashchange', render);
render();
