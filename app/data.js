// Data benih "Keluarga Anggrek" — keluarga fiktif, November 2026.
// Semua angka dihitung agar konsisten: jumlah transaksi per kategori
// SAMA PERSIS dengan CATEGORIES[].actual. Lihat check-consistency.mjs.
// Pemasukan 12.500.000 | Pengeluaran 7.956.000 | Sisa 4.544.000
// Anggaran belanja 8.850.000 + target tabungan 1.650.000 = 10.500.000 rencana,
// sisa tak teralokasi 2.000.000.

export const HOUSEHOLD = {
  name: "Keluarga Anggrek",
  members: "Ayah, Ibu, dan 2 anak",
  month: "2026-11",
  monthLabel: "November 2026",
  asOf: "26 November 2026",
};

export const CATEGORIES = [
  { id: "belanja", name: "Belanja Harian", budget: 3000000, actual: 2745000 },
  { id: "makan", name: "Makan & Jajan", budget: 1200000, actual: 1104000 },
  { id: "listrik", name: "Listrik & Air", budget: 650000, actual: 612000 },
  { id: "internet", name: "Internet & HP", budget: 450000, actual: 425000 },
  { id: "transport", name: "Transport", budget: 800000, actual: 735000 },
  { id: "sekolah", name: "Sekolah Anak", budget: 1500000, actual: 1500000 },
  { id: "kesehatan", name: "Kesehatan", budget: 500000, actual: 285000 },
  { id: "hiburan", name: "Hiburan", budget: 350000, actual: 240000 },
  { id: "lainnya", name: "Lainnya", budget: 400000, actual: 310000 },
];

export const SAVINGS_TARGET = 1650000;

export const SEED_TRANSACTIONS = [
  // Pemasukan
  { id: "t01", date: "2026-11-01", type: "masuk", category: "gaji", note: "Gaji Ayah", amount: 10000000 },
  { id: "t02", date: "2026-11-15", type: "masuk", category: "gaji", note: "Freelance desain Ibu", amount: 2500000 },
  // Belanja Harian — total 2.745.000
  { id: "t03", date: "2026-11-02", type: "keluar", category: "belanja", note: "Beras, minyak & telur", amount: 850000 },
  { id: "t04", date: "2026-11-08", type: "keluar", category: "belanja", note: "Belanja pasar mingguan", amount: 620000 },
  { id: "t05", date: "2026-11-15", type: "keluar", category: "belanja", note: "Sayur & buah pasar", amount: 480000 },
  { id: "t06", date: "2026-11-19", type: "keluar", category: "belanja", note: "Supermarket: sabun & tisu", amount: 395000 },
  { id: "t07", date: "2026-11-23", type: "keluar", category: "belanja", note: "Belanja pasar mingguan", amount: 400000 },
  // Makan & Jajan — total 1.104.000
  { id: "t08", date: "2026-11-03", type: "keluar", category: "makan", note: "Makan siang keluarga", amount: 185000 },
  { id: "t09", date: "2026-11-07", type: "keluar", category: "makan", note: "Bakso & es teh", amount: 240000 },
  { id: "t10", date: "2026-11-11", type: "keluar", category: "makan", note: "Jajan anak sekolah", amount: 165000 },
  { id: "t11", date: "2026-11-14", type: "keluar", category: "makan", note: "Ayam geprek takeaway", amount: 210000 },
  { id: "t12", date: "2026-11-18", type: "keluar", category: "makan", note: "Kopi & roti pagi", amount: 148000 },
  { id: "t13", date: "2026-11-24", type: "keluar", category: "makan", note: "Seblak & takoyaki", amount: 156000 },
  // Listrik & Air — total 612.000
  { id: "t14", date: "2026-11-04", type: "keluar", category: "listrik", note: "Token listrik 200 ribu", amount: 200000 },
  { id: "t15", date: "2026-11-17", type: "keluar", category: "listrik", note: "Token listrik 200 ribu", amount: 200000 },
  { id: "t16", date: "2026-11-12", type: "keluar", category: "listrik", note: "Tagihan air PDAM", amount: 212000 },
  // Internet & HP — total 425.000
  { id: "t17", date: "2026-11-06", type: "keluar", category: "internet", note: "Pulsa & kuota HP", amount: 75000 },
  { id: "t18", date: "2026-11-10", type: "keluar", category: "internet", note: "Internet rumah bulanan", amount: 350000 },
  // Transport — total 735.000
  { id: "t19", date: "2026-11-05", type: "keluar", category: "transport", note: "Bensin motor", amount: 150000 },
  { id: "t20", date: "2026-11-09", type: "keluar", category: "transport", note: "Tol & parkir", amount: 90000 },
  { id: "t21", date: "2026-11-12", type: "keluar", category: "transport", note: "Bensin motor", amount: 150000 },
  { id: "t22", date: "2026-11-16", type: "keluar", category: "transport", note: "Ojek online", amount: 120000 },
  { id: "t23", date: "2026-11-19", type: "keluar", category: "transport", note: "Bensin mobil", amount: 145000 },
  { id: "t24", date: "2026-11-25", type: "keluar", category: "transport", note: "Bensin motor", amount: 80000 },
  // Sekolah Anak — total 1.500.000
  { id: "t25", date: "2026-11-05", type: "keluar", category: "sekolah", note: "SPP anak November", amount: 900000 },
  { id: "t26", date: "2026-11-08", type: "keluar", category: "sekolah", note: "Buku & alat tulis", amount: 285000 },
  { id: "t27", date: "2026-11-13", type: "keluar", category: "sekolah", note: "Les matematika anak", amount: 315000 },
  // Kesehatan — total 285.000
  { id: "t28", date: "2026-11-10", type: "keluar", category: "kesehatan", note: "Obat flu & demam", amount: 125000 },
  { id: "t29", date: "2026-11-18", type: "keluar", category: "kesehatan", note: "Vitamin keluarga", amount: 85000 },
  { id: "t30", date: "2026-11-22", type: "keluar", category: "kesehatan", note: "Periksa gigi anak", amount: 75000 },
  // Hiburan — total 240.000
  { id: "t31", date: "2026-11-02", type: "keluar", category: "hiburan", note: "Langganan streaming", amount: 89000 },
  { id: "t32", date: "2026-11-21", type: "keluar", category: "hiburan", note: "Bioskop keluarga", amount: 151000 },
  // Lainnya — total 310.000
  { id: "t33", date: "2026-11-12", type: "keluar", category: "lainnya", note: "Laundry kiloan", amount: 120000 },
  { id: "t34", date: "2026-11-17", type: "keluar", category: "lainnya", note: "Potong rambut anak", amount: 95000 },
  { id: "t35", date: "2026-11-20", type: "keluar", category: "lainnya", note: "Hadiah ulang tahun", amount: 95000 },
];

export const SEED_BILLS = [
  { id: "b1", name: "Internet Rumah", amount: 350000, due: "2026-11-10", paid: true },
  { id: "b2", name: "SPP Anak", amount: 900000, due: "2026-11-05", paid: true },
  { id: "b3", name: "Listrik (Token)", amount: 400000, due: "2026-11-17", paid: true },
  { id: "b4", name: "Air PDAM", amount: 212000, due: "2026-11-12", paid: true },
  { id: "b5", name: "BPJS Kesehatan", amount: 350000, due: "2026-11-25", paid: false },
];

export const SEED_GOALS = [
  { id: "g1", name: "Dana Darurat", target: 10000000, saved: 6400000, note: "6 bulan biaya hidup" },
  { id: "g2", name: "Liburan Keluarga", target: 5000000, saved: 2100000, note: "Liburan akhir tahun" },
  { id: "g3", name: "DP Motor Baru", target: 8000000, saved: 1200000, note: "Ganti motor lama" },
];

export const OCTOBER = {
  income: 12000000,
  expense: 9850000,
  byCategory: {
    belanja: 3100000, makan: 1350000, listrik: 680000, internet: 450000,
    transport: 820000, sekolah: 1500000, kesehatan: 620000, hiburan: 480000,
    lainnya: 850000,
  },
};
