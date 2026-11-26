// Pemeriksa konsistensi angka benih — dijalankan SEBELUM screenshot.
// Angka rancangan sesi rebuild ini (bukan draf lama):
// pemasukan 12.500.000, pengeluaran 7.956.000, sisa 4.544.000,
// anggaran belanja 8.850.000 + tabungan 1.650.000 = 10.500.000 rencana,
// sisa tak teralokasi 2.000.000, tagihan 2.212.000 (belum lunas 350.000),
// tabungan terkumpul 9.700.000, Oktober 9.850.000.
import { CATEGORIES, OCTOBER, SAVINGS_TARGET, SEED_BILLS, SEED_GOALS, SEED_TRANSACTIONS } from "./app/data.js";

let failed = 0;
function check(label, actual, expected) {
  const ok = actual === expected;
  if (!ok) failed += 1;
  console.log(`${ok ? "OK  " : "FAIL"} ${label}: ${actual} (harap ${expected})`);
}
const sum = (rows) => rows.reduce((s, r) => s + r.amount, 0);
const income = sum(SEED_TRANSACTIONS.filter((r) => r.type === "masuk"));
const expense = sum(SEED_TRANSACTIONS.filter((r) => r.type === "keluar"));
check("pemasukan total", income, 12500000);
check("pengeluaran total", expense, 7956000);
check("sisa (masuk - keluar)", income - expense, 4544000);
for (const cat of CATEGORIES) {
  check(`kategori ${cat.id}`, sum(SEED_TRANSACTIONS.filter((r) => r.type === "keluar" && r.category === cat.id)), cat.actual);
}
const budgetTotal = CATEGORIES.reduce((s, c) => s + c.budget, 0);
check("anggaran belanja total", budgetTotal, 8850000);
check("rencana (anggaran + tabungan)", budgetTotal + SAVINGS_TARGET, 10500000);
check("sisa tak teralokasi", income - budgetTotal - SAVINGS_TARGET, 2000000);
check("tagihan total", sum(SEED_BILLS), 2212000);
check("tagihan belum lunas", sum(SEED_BILLS.filter((b) => !b.paid)), 350000);
check("tabungan terkumpul", SEED_GOALS.reduce((s, g) => s + g.saved, 0), 9700000);
check("oktober per kategori", Object.values(OCTOBER.byCategory).reduce((s, v) => s + v, 0), 9850000);
check("oktober pengeluaran", OCTOBER.expense, 9850000);
const inNov = SEED_TRANSACTIONS.every((r) => r.date >= "2026-11-01" && r.date <= "2026-11-26");
console.log(`${inNov ? "OK  " : "FAIL"} semua tanggal transaksi 1-26 Nov 2026`);
if (!inNov) failed += 1;
console.log(failed === 0 ? "SEMUA CEK LOLOS" : `${failed} CEK GAGAL`);
process.exit(failed === 0 ? 0 : 1);
