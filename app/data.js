// Data awal DompetKeluarga — anggaran rumah tangga keluarga Budi & Sari, November 2026.
// Semua angka dalam rupiah. Data ini hanya benih awal: perubahan pengguna disimpan
// di localStorage dan menimpa salinan ini, bukan file ini.

export const FAMILY = {
  name: 'Keluarga Budi & Sari',
  month: 'November 2026',
  monthLabel: 'Nov 2026',
  prevMonthLabel: 'Okt 2026',
  members: ['Budi (ayah)', 'Sari (ibu)', 'Raka (anak, 9 th)'],
};

export const CATEGORIES = [
  { id: 'makanan', label: 'Makanan', color: '#e07840', icon: '🍲' },
  { id: 'transport', label: 'Transport', color: '#3f8fbf', icon: '🛵' },
  { id: 'tagihan', label: 'Tagihan', color: '#7a68c9', icon: '💡' },
  { id: 'pendidikan', label: 'Pendidikan', color: '#2fa37a', icon: '📚' },
  { id: 'hiburan', label: 'Hiburan', color: '#d14f8a', icon: '🎬' },
  { id: 'kesehatan', label: 'Kesehatan', color: '#c94f4f', icon: '💊' },
  { id: 'tabungan', label: 'Tabungan', color: '#b98a1d', icon: '🐷' },
  { id: 'lainnya', label: 'Lainnya', color: '#6b7280', icon: '🧺' },
  { id: 'pemasukan', label: 'Pemasukan', color: '#2fa37a', icon: '💰' },
];

// Anggaran bulanan per kategori (rupiah), November 2026.
export const BUDGETS = [
  { category: 'makanan', limit: 2500000 },
  { category: 'transport', limit: 800000 },
  { category: 'tagihan', limit: 1200000 },
  { category: 'pendidikan', limit: 1000000 },
  { category: 'hiburan', limit: 500000 },
  { category: 'kesehatan', limit: 400000 },
  { category: 'tabungan', limit: 2000000 },
];

// Transaksi November 2026. amount > 0 = uang masuk, < 0 = uang keluar.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'Gaji bulanan Budi', category: 'pemasukan', amount: 8500000 },
  { id: 't02', date: '2026-11-01', desc: 'Belanja pasar minggu 1', category: 'makanan', amount: -320000 },
  { id: 't03', date: '2026-11-02', desc: 'Token listrik PLN', category: 'tagihan', amount: -215000 },
  { id: 't04', date: '2026-11-02', desc: 'Bensin motor', category: 'transport', amount: -50000 },
  { id: 't05', date: '2026-11-03', desc: 'SPP sekolah Raka', category: 'pendidikan', amount: -450000 },
  { id: 't06', date: '2026-11-03', desc: 'Jajan sekolah Raka', category: 'makanan', amount: -25000 },
  { id: 't07', date: '2026-11-04', desc: 'Internet rumah', category: 'tagihan', amount: -350000 },
  { id: 't08', date: '2026-11-05', desc: 'Belanja mingguan Superindo', category: 'makanan', amount: -485000 },
  { id: 't09', date: '2026-11-06', desc: 'Ojek online ke kantor', category: 'transport', amount: -35000 },
  { id: 't10', date: '2026-11-07', desc: 'Laundry kiloan', category: 'lainnya', amount: -60000 },
  { id: 't11', date: '2026-11-08', desc: 'Freelance desain Sari', category: 'pemasukan', amount: 1200000 },
  { id: 't12', date: '2026-11-09', desc: 'Belanja pasar minggu 2', category: 'makanan', amount: -290000 },
  { id: 't13', date: '2026-11-10', desc: 'Iuran air PDAM', category: 'tagihan', amount: -120000 },
  { id: 't14', date: '2026-11-11', desc: 'Buku & alat tulis Raka', category: 'pendidikan', amount: -180000 },
  { id: 't15', date: '2026-11-12', desc: 'Bensin motor', category: 'transport', amount: -50000 },
  { id: 't16', date: '2026-11-13', desc: 'Nonton bioskop sekeluarga', category: 'hiburan', amount: -150000 },
  { id: 't17', date: '2026-11-14', desc: 'Belanja mingguan Superindo', category: 'makanan', amount: -430000 },
  { id: 't18', date: '2026-11-15', desc: 'Obat & vitamin', category: 'kesehatan', amount: -95000 },
  { id: 't19', date: '2026-11-16', desc: 'Langganan streaming film', category: 'hiburan', amount: -54000 },
  { id: 't20', date: '2026-11-17', desc: 'Pulsa & paket data', category: 'tagihan', amount: -100000 },
  { id: 't21', date: '2026-11-18', desc: 'Servis motor bulanan', category: 'transport', amount: -175000 },
  { id: 't22', date: '2026-11-19', desc: 'Belanja pasar minggu 3', category: 'makanan', amount: -310000 },
  { id: 't23', date: '2026-11-20', desc: 'Les matematika Raka', category: 'pendidikan', amount: -300000 },
  { id: 't24', date: '2026-11-21', desc: 'Makan di luar sekeluarga', category: 'makanan', amount: -185000 },
  { id: 't25', date: '2026-11-22', desc: 'Periksa gigi Sari', category: 'kesehatan', amount: -250000 },
  { id: 't26', date: '2026-11-23', desc: 'Belanja mingguan Superindo', category: 'makanan', amount: -410000 },
  { id: 't27', date: '2026-11-24', desc: 'Parkir & tol', category: 'transport', amount: -45000 },
  { id: 't28', date: '2026-11-25', desc: 'Setoran dana darurat', category: 'tabungan', amount: -500000 },
  { id: 't29', date: '2026-11-26', desc: 'Hadiah ulang tahun Ibu', category: 'lainnya', amount: -200000 },
  { id: 't30', date: '2026-11-26', desc: 'Bensin motor', category: 'transport', amount: -50000 },
  { id: 't31', date: '2026-11-27', desc: 'Belanja pasar minggu 4', category: 'makanan', amount: -275000 },
  { id: 't32', date: '2026-11-27', desc: 'Camilan & buah', category: 'makanan', amount: -65000 },
];

// Ringkasan Oktober 2026 untuk perbandingan di halaman Laporan.
export const PREV_MONTH = {
  income: 9200000,
  expense: 6850000,
  byCategory: {
    makanan: 2420000,
    transport: 520000,
    tagihan: 810000,
    pendidikan: 890000,
    hiburan: 310000,
    kesehatan: 280000,
    tabungan: 500000,
    lainnya: 320000,
  },
};

// Tujuan tabungan keluarga.
export const GOALS = [
  { id: 'g1', name: 'Dana Darurat', desc: 'Cadangan 6 bulan pengeluaran', target: 20000000, saved: 12500000, icon: '🛟' },
  { id: 'g2', name: 'Liburan ke Bali', desc: 'Liburan keluarga akhir tahun', target: 6000000, saved: 2350000, icon: '🏖️' },
  { id: 'g3', name: 'DP Rumah', desc: 'Uang muka rumah pertama', target: 50000000, saved: 8000000, icon: '🏠' },
];

// Tips hemat yang ditampilkan di dashboard.
export const TIPS = [
  'Belanja pasar di pagi hari biasanya lebih murah Rp20–40 ribu per minggu.',
  'Makanan sudah melewati anggaran bulan ini — masak di rumah 3 hari ke depan bisa menghemat ~Rp150 ribu.',
  'Cek langganan streaming: dua layanan yang jarang dipakai bisa dihemat Rp54 ribu/bulan.',
];
