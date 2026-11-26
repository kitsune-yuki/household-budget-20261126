// Kamus dwibahasa ID / EN — semua teks UI ada di sini, satu kunci dua bahasa.
// Angka tetap Rupiah di kedua bahasa. Nama bulan ikut bahasa (lihat format.js).

export const STRINGS = {
  id: {
    brand: "Anggaran Rumah Kita",
    tagline: "Keluarga Anggrek · November 2026",
    nav_home: "Beranda", nav_tx: "Transaksi", nav_budget: "Anggaran",
    nav_bills: "Tagihan", nav_savings: "Tabungan", nav_report: "Laporan",
    asOf: "Data per 26 November 2026",
    remaining: "Sisa Uang", income: "Pemasukan", expense: "Pengeluaran",
    budgetUsed: "Anggaran Terpakai", ofBudget: "dari anggaran belanja",
    unallocated: "Sisa tak teralokasi", planned: "Rencana (anggaran + tabungan)",
    byCategory: "Pengeluaran per Kategori",
    recentTx: "Transaksi Terakhir", seeAll: "Lihat semua →",
    billsDue: "Tagihan Minggu Ini", savingsTitle: "Target Tabungan",
    addTx: "Tambah Transaksi", date: "Tanggal", type: "Jenis",
    in: "Masuk", out: "Keluar", category: "Kategori", amount: "Jumlah (Rp)",
    note: "Catatan", save: "Simpan", cancel: "Batal", del: "Hapus",
    search: "Cari catatan…", allCategories: "Semua kategori", allTypes: "Semua jenis",
    filter: "Filter", noTx: "Tidak ada transaksi yang cocok.",
    budgetTitle: "Anggaran November 2026", editBudget: "Ubah Anggaran", used: "Terpakai", left: "Sisa",
    over: "Lebih", edit: "Ubah", saveBudget: "Simpan Anggaran",
    billsTitle: "Tagihan Rutin", due: "Jatuh tempo", paid: "Lunas", unpaid: "Belum lunas",
    markPaid: "Tandai Lunas", totalBills: "Total tagihan bulan ini", unpaidTotal: "Belum dibayar",
    savingsPage: "Tabungan & Tujuan", saved: "Terkumpul", target: "Target",
    addSaving: "Tambah Tabungan", chooseGoal: "Pilih tujuan",
    reportTitle: "Laporan November 2026", vsOct: "Banding Oktober 2026",
    octIncome: "Pemasukan Okt", octExpense: "Pengeluaran Okt",
    biggest: "Kategori Terbesar", exportCsv: "Export CSV", print: "Cetak",
    summary: "Ringkasan", tip: "Tips",
    tipText: "Makan & Jajan sudah 92% dari anggaran — masak di rumah 3x seminggu bisa menghemat sekitar Rp 300.000.",
    reset: "Reset ke Data Awal",
    confirmDel: "Hapus transaksi ini?",
    added: "Transaksi ditambahkan.",
    savedMsg: "Tersimpan.",
    goalNames: { gaji: "Pemasukan" },
    catNames: {
      belanja: "Belanja Harian", makan: "Makan & Jajan", listrik: "Listrik & Air",
      internet: "Internet & HP", transport: "Transport", sekolah: "Sekolah Anak",
      kesehatan: "Kesehatan", hiburan: "Hiburan", lainnya: "Lainnya",
    },
    footer: "Data fiktif Keluarga Anggrek · Semua tersimpan di perangkatmu (localStorage) · Tanpa internet",
  },
  en: {
    brand: "Our Household Budget",
    tagline: "The Anggrek Family · November 2026",
    nav_home: "Home", nav_tx: "Transactions", nav_budget: "Budget",
    nav_bills: "Bills", nav_savings: "Savings", nav_report: "Report",
    asOf: "Data as of 26 November 2026",
    remaining: "Money Left", income: "Income", expense: "Spending",
    budgetUsed: "Budget Used", ofBudget: "of the spending budget",
    unallocated: "Unallocated remainder", planned: "Planned (budget + savings)",
    byCategory: "Spending by Category",
    recentTx: "Recent Transactions", seeAll: "See all →",
    billsDue: "Bills This Week", savingsTitle: "Savings Goals",
    addTx: "Add Transaction", date: "Date", type: "Type",
    in: "Income", out: "Expense", category: "Category", amount: "Amount (Rp)",
    note: "Note", save: "Save", cancel: "Cancel", del: "Delete",
    search: "Search notes…", allCategories: "All categories", allTypes: "All types",
    filter: "Filter", noTx: "No transactions match.",
    budgetTitle: "November 2026 Budget", editBudget: "Edit Budget", used: "Spent", left: "Left",
    over: "Over", edit: "Edit", saveBudget: "Save Budget",
    billsTitle: "Recurring Bills", due: "Due", paid: "Paid", unpaid: "Unpaid",
    markPaid: "Mark as Paid", totalBills: "Total bills this month", unpaidTotal: "Unpaid",
    savingsPage: "Savings & Goals", saved: "Saved", target: "Target",
    addSaving: "Add Savings", chooseGoal: "Choose a goal",
    reportTitle: "November 2026 Report", vsOct: "Compared to October 2026",
    octIncome: "Oct income", octExpense: "Oct spending",
    biggest: "Biggest Categories", exportCsv: "Export CSV", print: "Print",
    summary: "Summary", tip: "Tip",
    tipText: "Food & snacks are already at 92% of budget — cooking at home 3x a week could save about Rp 300,000.",
    reset: "Reset to Seed Data",
    confirmDel: "Delete this transaction?",
    added: "Transaction added.",
    savedMsg: "Saved.",
    goalNames: { gaji: "Income" },
    catNames: {
      belanja: "Daily Groceries", makan: "Food & Snacks", listrik: "Electricity & Water",
      internet: "Internet & Phone", transport: "Transport", sekolah: "Children's School",
      kesehatan: "Health", hiburan: "Entertainment", lainnya: "Other",
    },
    footer: "Fictional Anggrek Family data · Everything is stored on your device (localStorage) · No internet needed",
  },
};

export const META = {
  id: { title: "Anggaran Rumah Kita — Anggaran Rumah Tangga Keluarga Anggrek", desc: "Situs anggaran rumah tangga berbahasa Indonesia dalam Rupiah: pemasukan, pengeluaran, anggaran, tagihan, tabungan, dan laporan November 2026." },
  en: { title: "Our Household Budget — The Anggrek Family Household Budget", desc: "An Indonesian household budget site in Rupiah: income, spending, budget, bills, savings, and the November 2026 report." },
};

export function t(lang, key) {
  return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.id[key] || key;
}

export function catName(lang, id) {
  if (id === "gaji") return lang === "en" ? "Income" : "Pemasukan";
  return (STRINGS[lang].catNames[id] || STRINGS.id.catNames[id] || id);
}
