// Tes interaksi situs rebuild — DOM sesuai app/views.js sesi ini.
// 1 tambah transaksi, 2 filter/cari, 3 hapus, 4 tandai tagihan lunas,
// 5 ubah anggaran, 6 tambah tabungan, 7 persist reload, 8 reset, 9 EN + dark.
import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });
page.on("dialog", (d) => d.accept());
const text = async () => (await page.textContent("#app")).replace(/\s+/g, " ");
const ok = (label, cond) => console.log((cond ? "OK   " : "FAIL ") + label);

// 0. Semua route render tanpa error
for (const r of ["", "transaksi", "anggaran", "tagihan", "tabungan", "laporan"]) {
  await page.goto("http://localhost:8080/#/" + r, { waitUntil: "networkidle" });
  await page.waitForFunction(() => window.__shotReady === true, { timeout: 5000 });
  ok(`route #/${r || "(beranda)"} render`, (await text()).length > 100);
}
ok("beranda tampil Rp 7.956.000", (await page.goto("http://localhost:8080/#/", { waitUntil: "networkidle" }), await page.waitForFunction(() => window.__shotReady === true), (await text()).includes("Rp 7.956.000")));

// 1. Tambah transaksi Rp 50.000 Makan & Jajan
await page.goto("http://localhost:8080/#/transaksi", { waitUntil: "networkidle" });
await page.waitForFunction(() => window.__shotReady === true);
await page.fill('#tx-form input[name="amount"]', "50000");
await page.fill('#tx-form input[name="note"]', "Tes jajan sore");
await page.selectOption('#tx-form select[name="category"]', "makan");
await page.click('#tx-form button[type="submit"]');
await page.waitForTimeout(300);
await page.goto("http://localhost:8080/#/", { waitUntil: "networkidle" });
await page.waitForFunction(() => window.__shotReady === true);
ok("setelah tambah: pengeluaran Rp 8.006.000", (await text()).includes("Rp 8.006.000"));

// 2. Filter cari "pasar" -> 4 baris (3 belanja pasar + 1? hitung: t04,t05,t07 = 3 + "Belanja pasar" di t?? = 3)
await page.goto("http://localhost:8080/#/transaksi", { waitUntil: "networkidle" });
await page.waitForFunction(() => window.__shotReady === true);
await page.fill("#f-q", "pasar");
await page.waitForTimeout(300);
console.log("   filter pasar: baris =", await page.locator("tbody tr").count(), "(harap 3)");
await page.fill("#f-q", "Tes jajan");
await page.waitForTimeout(300);
ok("cari 'Tes jajan' ketemu 1 baris", (await page.locator("tbody tr").count()) === 1);

// 3. Hapus transaksi tes
await page.click("[data-del]");
await page.waitForTimeout(300);
ok("setelah hapus: 'Tidak ada transaksi' tampil", (await text()).includes("Tidak ada transaksi yang cocok"));
await page.fill("#f-q", "");
await page.waitForTimeout(300);

// 4. Tagihan: tandai BPJS (b5) lunas
await page.goto("http://localhost:8080/#/tagihan", { waitUntil: "networkidle" });
await page.waitForFunction(() => window.__shotReady === true);
await page.click('[data-pay="b5"]');
await page.waitForTimeout(300);
ok("setelah lunas BPJS: belum dibayar Rp 0", (await text()).includes("Rp 0"));

// 5. Anggaran: ubah Belanja jadi 3.200.000
await page.goto("http://localhost:8080/#/anggaran", { waitUntil: "networkidle" });
await page.waitForFunction(() => window.__shotReady === true);
await page.fill('.budget-form[data-cat="belanja"] input[name="budget"]', "3200000");
await page.click('.budget-form[data-cat="belanja"] button[type="submit"]');
await page.waitForTimeout(300);
ok("setelah ubah anggaran: ada Rp 3.200.000", (await text()).includes("Rp 3.200.000"));

// 6. Tabungan: tambah 100.000 ke Dana Darurat (g1)
await page.goto("http://localhost:8080/#/tabungan", { waitUntil: "networkidle" });
await page.waitForFunction(() => window.__shotReady === true);
await page.fill('#save-form input[name="amount"]', "100000");
await page.click('#save-form button[type="submit"]');
await page.waitForTimeout(300);
ok("setelah tambah tabungan: Rp 6.500.000", (await text()).includes("Rp 6.500.000"));

// 7. Reload: perubahan tersimpan
await page.reload({ waitUntil: "networkidle" });
await page.waitForFunction(() => window.__shotReady === true);
ok("setelah reload: masih Rp 6.500.000", (await text()).includes("Rp 6.500.000"));

// 8. Bahasa EN + mode gelap
await page.click("#lang-en");
await page.waitForTimeout(300);
ok("EN: judul 'Our Household Budget'", (await page.textContent("#brand-name")) === "Our Household Budget");
await page.click("#theme-btn");
await page.waitForTimeout(200);
ok("dark: data-theme=dark", (await page.evaluate(() => document.documentElement.getAttribute("data-theme"))) === "dark");
// kembali ke ID + light untuk screenshot
await page.click("#lang-id");
await page.click("#theme-btn");
await page.waitForTimeout(200);
ok("kembali light", (await page.evaluate(() => document.documentElement.getAttribute("data-theme"))) === "light");

// 9. Reset lewat Laporan
await page.goto("http://localhost:8080/#/laporan", { waitUntil: "networkidle" });
await page.waitForFunction(() => window.__shotReady === true);
await page.click("#reset-btn");
await page.waitForTimeout(300);
await page.goto("http://localhost:8080/#/", { waitUntil: "networkidle" });
await page.waitForFunction(() => window.__shotReady === true);
ok("setelah reset: pengeluaran kembali Rp 7.956.000", (await text()).includes("Rp 7.956.000"));
console.log("ERRORS:", errors.length ? errors.join(" | ") : "none");
await browser.close();
