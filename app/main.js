// Router hash + semua interaksi. Bahasa & tema tersimpan di localStorage;
// pertama kali tema mengikuti prefers-color-scheme.

import { loadState, saveState, resetState, addTransaction, deleteTransaction, setBudget, markBillPaid, addSaving } from "./store.js";
import { viewHome, viewTransactions, viewBudget, viewBills, viewSavings, viewReport } from "./views.js";
import { t, META } from "./i18n.js";

const app = document.getElementById("app");
const nav = document.getElementById("nav");
let state = loadState();
let lang = localStorage.getItem("ark-lang") || "id";
let filter = { cat: "", kind: "", q: "" };

function applyTheme() {
  const saved = localStorage.getItem("ark-theme");
  const theme = saved || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("theme-btn");
  if (btn) btn.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
}

function applyLang() {
  document.documentElement.lang = lang;
  document.title = META[lang].title;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", META[lang].desc);
  document.querySelectorAll("[data-nav]").forEach((a) => { a.textContent = t(lang, a.dataset.nav); });
  document.getElementById("brand-name").textContent = t(lang, "brand");
  document.getElementById("brand-tag").textContent = t(lang, "tagline");
  document.getElementById("foot").textContent = t(lang, "footer");
  document.querySelectorAll("[data-lang-btn]").forEach((b) => b.classList.toggle("active", b.dataset.langBtn === lang));
}

function route() {
  const hash = location.hash || "#/";
  const path = hash.replace(/^#/, "") || "/";
  window.__shotReady = false;
  let html = "";
  if (path === "/" || path === "") html = viewHome(state, lang);
  else if (path === "/transaksi") html = viewTransactions(state, lang, filter);
  else if (path === "/anggaran") html = viewBudget(state, lang);
  else if (path === "/tagihan") html = viewBills(state, lang);
  else if (path === "/tabungan") html = viewSavings(state, lang);
  else if (path === "/laporan") html = viewReport(state, lang);
  else html = viewHome(state, lang);
  app.innerHTML = html;
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + path));
  bindPage(path);
  window.__shotReady = true;
}

function bindPage(path) {
  const txForm = document.getElementById("tx-form");
  if (txForm) txForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(txForm);
    addTransaction(state, {
      date: fd.get("date"), type: fd.get("type"), category: fd.get("category"),
      note: String(fd.get("note")).trim(), amount: Number(fd.get("amount")),
    });
    document.getElementById("tx-msg").textContent = t(lang, "added");
    route();
  });
  document.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", () => {
    if (window.confirm(t(lang, "confirmDel"))) { deleteTransaction(state, b.dataset.del); route(); }
  }));
  const fCat = document.getElementById("f-cat");
  if (fCat) fCat.addEventListener("change", () => { filter.cat = fCat.value; route(); });
  const fKind = document.getElementById("f-kind");
  if (fKind) fKind.addEventListener("change", () => { filter.kind = fKind.value; route(); });
  const fQ = document.getElementById("f-q");
  if (fQ) fQ.addEventListener("input", () => { filter.q = fQ.value; route(); });
  document.querySelectorAll(".budget-form").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault();
    setBudget(state, f.dataset.cat, Number(new FormData(f).get("budget")));
    route();
  }));
  document.querySelectorAll("[data-pay]").forEach((b) => b.addEventListener("click", () => { markBillPaid(state, b.dataset.pay); route(); }));
  const saveForm = document.getElementById("save-form");
  if (saveForm) saveForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(saveForm);
    addSaving(state, fd.get("goal"), Number(fd.get("amount")));
    document.getElementById("save-msg").textContent = t(lang, "savedMsg");
    route();
  });
  const csvBtn = document.getElementById("export-csv");
  if (csvBtn) csvBtn.addEventListener("click", () => {
    const head = "tanggal,jenis,kategori,catatan,jumlah\n";
    const body = state.transactions.map((r) => `${r.date},${r.type},${r.category},"${String(r.note).replace(/"/g, '""')}",${r.amount}`).join("\n");
    const blob = new Blob([head + body], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "laporan-november-2026.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  });
  const printBtn = document.getElementById("print-btn");
  if (printBtn) printBtn.addEventListener("click", () => window.print());
  const resetBtn = document.getElementById("reset-btn");
  if (resetBtn) resetBtn.addEventListener("click", () => {
    if (window.confirm(t(lang, "reset"))) { state = resetState(); route(); }
  });
}

document.getElementById("lang-id")?.addEventListener("click", () => { lang = "id"; localStorage.setItem("ark-lang", lang); applyLang(); route(); });
document.getElementById("lang-en")?.addEventListener("click", () => { lang = "en"; localStorage.setItem("ark-lang", lang); applyLang(); route(); });
document.getElementById("theme-btn")?.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme");
  localStorage.setItem("ark-theme", cur === "dark" ? "light" : "dark");
  applyTheme();
});

applyTheme();
applyLang();
window.addEventListener("hashchange", route);
route();
