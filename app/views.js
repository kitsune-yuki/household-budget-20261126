// Satu fungsi render per halaman (hash-route). Semua nilai dari pengguna
// di-escape lewat escapeHtml. Semua teks lewat kamus i18n (t / catName).

import { CATEGORIES, OCTOBER, SAVINGS_TARGET, HOUSEHOLD } from "./data.js";
import { rupiah, rupiahShort, formatDate, pct, escapeHtml } from "./format.js";
import { t, catName } from "./i18n.js";
import { totals, actualByCategory, statusOf } from "./store.js";
import { barChart, donutChart, progressBar } from "./charts.js";

function statusBadge(lang, st) {
  if (st === "over") return `<span class="badge bad">${t(lang, "over")}</span>`;
  if (st === "near") return `<span class="badge warn">≥80%</span>`;
  return `<span class="badge ok">${t(lang, "paid") === "Lunas" ? "Aman" : "OK"}</span>`;
}

export function viewHome(state, lang) {
  const tot = totals(state);
  const actual = actualByCategory(state);
  const budgetPct = pct(tot.expense, tot.budgetTotal);
  const recent = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
  const unpaid = state.bills.filter((b) => !b.paid);
  const donutSlices = CATEGORIES.map((c) => ({ label: catName(lang, c.id), value: actual[c.id] })).filter((s) => s.value > 0);
  const bars = CATEGORIES.map((c) => ({ label: catName(lang, c.id), value: actual[c.id], max: state.budgets[c.id], status: statusOf(actual[c.id], state.budgets[c.id]) }));

  return `
  <section class="bento">
    <div class="card hero span2">
      <h1 class="eyebrow">${HOUSEHOLD.name} · ${lang === "en" ? "November 2026" : "November 2026"}</h1>
      <p class="muted">${t(lang, "remaining")}</p>
      <p class="big-num">${rupiah(tot.remaining)}</p>
      <p class="muted">${t(lang, "income")} ${rupiah(tot.income)} · ${t(lang, "expense")} ${rupiah(tot.expense)}</p>
    </div>
    <div class="card">
      <p class="muted">${t(lang, "income")}</p>
      <p class="num">${rupiah(tot.income)}</p>
      <p class="muted small">Gaji Rp 10.000.000 + Freelance Rp 2.500.000</p>
    </div>
    <div class="card">
      <p class="muted">${t(lang, "expense")}</p>
      <p class="num">${rupiah(tot.expense)}</p>
      <p class="muted small">${t(lang, "budgetUsed")}: ${budgetPct}%</p>
    </div>
    <div class="card span2">
      <h2>${t(lang, "byCategory")}</h2>
      ${donutChart(donutSlices, tot.expense)}
    </div>
    <div class="card span2">
      <h2>${t(lang, "budgetUsed")} — ${rupiah(tot.expense)} <span class="muted">/ ${rupiah(tot.budgetTotal)}</span></h2>
      ${barChart(bars)}
      <p class="muted small">${t(lang, "planned")}: ${rupiah(tot.planned)} · ${t(lang, "unallocated")}: ${rupiah(tot.unallocated)}</p>
    </div>
    <div class="card span2">
      <h2>${t(lang, "recentTx")}</h2>
      <table class="tbl"><tbody>
      ${recent.map((r) => `<tr><td>${formatDate(r.date, lang)}</td><td>${escapeHtml(r.note)}</td>
        <td class="r ${r.type === "masuk" ? "in" : "out"}">${r.type === "masuk" ? "+" : "−"} ${rupiah(r.amount)}</td></tr>`).join("")}
      </tbody></table>
      <p><a href="#/transaksi">${t(lang, "seeAll")}</a></p>
    </div>
    <div class="card">
      <h2>${t(lang, "billsDue")}</h2>
      ${unpaid.length ? unpaid.map((b) => `<p>⚠ ${escapeHtml(b.name)} — <b>${rupiah(b.amount)}</b><br><span class="muted small">${t(lang, "due")} ${formatDate(b.due, lang)}</span></p>`).join("") : `<p>✓ ${t(lang, "paid")} — ${lang === "en" ? "all bills paid" : "semua tagihan lunas"}</p>`}
      <p><a href="#/tagihan">${t(lang, "nav_bills")} →</a></p>
    </div>
    <div class="card">
      <h2>${t(lang, "savingsTitle")}</h2>
      ${state.goals.map((g) => `<p>${escapeHtml(g.name)} — <b>${pct(g.saved, g.target)}%</b><br>${progressBar(g.saved, g.target)}<span class="muted small">${rupiah(g.saved)} / ${rupiah(g.target)}</span></p>`).join("")}
      <p><a href="#/tabungan">${t(lang, "nav_savings")} →</a></p>
    </div>
    <div class="card span2 tip">
      <h2>💡 ${t(lang, "tip")}</h2>
      <p>${t(lang, "tipText")}</p>
    </div>
  </section>`;
}

function txRow(r, lang) {
  return `<tr>
    <td>${formatDate(r.date, lang)}</td>
    <td>${escapeHtml(r.note)}</td>
    <td>${catName(lang, r.category)}</td>
    <td class="r ${r.type === "masuk" ? "in" : "out"}">${r.type === "masuk" ? "+" : "−"} ${rupiah(r.amount)}</td>
    <td><button class="btn small danger" data-del="${r.id}">${t(lang, "del")}</button></td>
  </tr>`;
}

export function viewTransactions(state, lang, filter) {
  const rows = state.transactions.filter((r) => {
    if (filter.cat && r.category !== filter.cat) return false;
    if (filter.kind && r.type !== filter.kind) return false;
    if (filter.q && !r.note.toLowerCase().includes(filter.q.toLowerCase())) return false;
    return true;
  }).sort((a, b) => (a.date < b.date ? 1 : -1));
  const cats = [{ id: "", name: t(lang, "allCategories") }, ...CATEGORIES.map((c) => ({ id: c.id, name: catName(lang, c.id) })), { id: "gaji", name: t(lang, "income") }];

  return `
  <h1>${t(lang, "nav_tx")}</h1>
  <p class="muted">${t(lang, "asOf")}</p>
  <section class="card">
    <h2>${t(lang, "addTx")}</h2>
    <form id="tx-form" class="form-grid">
      <label>${t(lang, "date")}<input type="date" name="date" value="2026-11-26" required></label>
      <label>${t(lang, "type")}<select name="type"><option value="keluar">${t(lang, "out")}</option><option value="masuk">${t(lang, "in")}</option></select></label>
      <label>${t(lang, "category")}<select name="category">
        ${CATEGORIES.map((c) => `<option value="${c.id}">${catName(lang, c.id)}</option>`).join("")}
        <option value="gaji">${t(lang, "income")}</option>
      </select></label>
      <label>${t(lang, "amount")}<input type="number" name="amount" min="1000" step="1000" required placeholder="150000"></label>
      <label class="wide">${t(lang, "note")}<input type="text" name="note" maxlength="80" required placeholder="Belanja pasar"></label>
      <button class="btn primary wide" type="submit">${t(lang, "save")}</button>
    </form>
    <p id="tx-msg" class="muted" aria-live="polite"></p>
  </section>
  <section class="card">
    <div class="filters">
      <select id="f-cat">${cats.map((c) => `<option value="${c.id}" ${filter.cat === c.id ? "selected" : ""}>${escapeHtml(c.name)}</option>`).join("")}</select>
      <select id="f-kind">
        <option value="">${t(lang, "allTypes")}</option>
        <option value="masuk" ${filter.kind === "masuk" ? "selected" : ""}>${t(lang, "in")}</option>
        <option value="keluar" ${filter.kind === "keluar" ? "selected" : ""}>${t(lang, "out")}</option>
      </select>
      <input id="f-q" type="search" placeholder="${t(lang, "search")}" value="${escapeHtml(filter.q || "")}">
    </div>
    <table class="tbl"><thead><tr><th>${t(lang, "date")}</th><th>${t(lang, "note")}</th><th>${t(lang, "category")}</th><th class="r">${t(lang, "amount")}</th><th></th></tr></thead>
    <tbody>${rows.length ? rows.map((r) => txRow(r, lang)).join("") : `<tr><td colspan="5">${t(lang, "noTx")}</td></tr>`}</tbody></table>
    <p class="muted small">${rows.length} ${lang === "en" ? "transactions shown" : "transaksi ditampilkan"}</p>
  </section>`;
}

export function viewBudget(state, lang) {
  const actual = actualByCategory(state);
  return `
  <h1>${t(lang, "budgetTitle")}</h1>
  <p class="muted">${t(lang, "planned")}: ${rupiah(totals(state).planned)} · ${t(lang, "unallocated")}: ${rupiah(totals(state).unallocated)}</p>
  <section class="bento budget-grid">
  ${CATEGORIES.map((c) => {
    const a = actual[c.id], b = state.budgets[c.id], p = pct(a, b), st = statusOf(a, b);
    return `<div class="card">
      <div class="row-between"><h2>${catName(lang, c.id)}</h2>${statusBadge(lang, st)}</div>
      <p class="num">${rupiah(a)} <span class="muted">/ ${rupiah(b)}</span></p>
      ${progressBar(a, b)}
      <p class="muted small">${p}% · ${t(lang, "used")} ${rupiah(a)} · ${t(lang, "left")} ${rupiah(Math.max(0, b - a))}${a > b ? ` · ${t(lang, "over")} ${rupiah(a - b)}` : ""}</p>
      <form class="budget-form" data-cat="${c.id}">
        <label>${t(lang, "editBudget")}
          <input type="number" name="budget" min="0" step="50000" value="${b}"></label>
        <button class="btn small" type="submit">${t(lang, "saveBudget")}</button>
      </form>
    </div>`;
  }).join("")}
  </section>`;
}

export function viewBills(state, lang) {
  const total = state.bills.reduce((s, b) => s + b.amount, 0);
  const unpaid = state.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  return `
  <h1>${t(lang, "billsTitle")}</h1>
  <p class="muted">${t(lang, "totalBills")}: <b>${rupiah(total)}</b> · ${t(lang, "unpaidTotal")}: <b>${rupiah(unpaid)}</b></p>
  <section class="card"><table class="tbl"><thead><tr><th>${t(lang, "nav_bills")}</th><th class="r">${t(lang, "amount")}</th><th>${t(lang, "due")}</th><th>${t(lang, "paid")}</th><th></th></tr></thead>
  <tbody>${state.bills.map((b) => `<tr>
    <td>${escapeHtml(b.name)}</td><td class="r">${rupiah(b.amount)}</td><td>${formatDate(b.due, lang)}</td>
    <td>${b.paid ? `<span class="badge ok">${t(lang, "paid")}</span>` : `<span class="badge warn">${t(lang, "unpaid")}</span>`}</td>
    <td>${b.paid ? "" : `<button class="btn small primary" data-pay="${b.id}">${t(lang, "markPaid")}</button>`}</td>
  </tr>`).join("")}</tbody></table></section>`;
}

export function viewSavings(state, lang) {
  const savedTotal = state.goals.reduce((s, g) => s + g.saved, 0);
  const targetTotal = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <h1>${t(lang, "savingsPage")}</h1>
  <p class="muted">${t(lang, "saved")}: <b>${rupiah(savedTotal)}</b> / ${rupiah(targetTotal)} · ${t(lang, "target")} ${lang === "en" ? "monthly" : "bulanan"}: ${rupiah(SAVINGS_TARGET)}</p>
  <section class="bento">
  ${state.goals.map((g) => `<div class="card">
    <h2>${escapeHtml(g.name)}</h2>
    <p class="muted small">${escapeHtml(g.note)}</p>
    <p class="num">${rupiah(g.saved)} <span class="muted">/ ${rupiah(g.target)}</span></p>
    ${progressBar(g.saved, g.target)}
    <p class="muted small">${pct(g.saved, g.target)}% · ${t(lang, "left")} ${rupiah(g.target - g.saved)}</p>
  </div>`).join("")}
  <div class="card">
    <h2>${t(lang, "addSaving")}</h2>
    <form id="save-form" class="form-grid">
      <label>${t(lang, "chooseGoal")}<select name="goal">${state.goals.map((g) => `<option value="${g.id}">${escapeHtml(g.name)}</option>`).join("")}</select></label>
      <label>${t(lang, "amount")}<input type="number" name="amount" min="10000" step="10000" required placeholder="100000"></label>
      <button class="btn primary" type="submit">${t(lang, "save")}</button>
    </form>
    <p id="save-msg" class="muted" aria-live="polite"></p>
  </div>
  </section>`;
}

export function viewReport(state, lang) {
  const tot = totals(state);
  const actual = actualByCategory(state);
  const biggest = [...CATEGORIES].sort((a, b) => actual[b.id] - actual[a.id]).slice(0, 3);
  const oct = OCTOBER;
  const diff = tot.expense - oct.expense;
  return `
  <h1>${t(lang, "reportTitle")}</h1>
  <section class="bento">
    <div class="card"><p class="muted">${t(lang, "income")}</p><p class="num">${rupiah(tot.income)}</p></div>
    <div class="card"><p class="muted">${t(lang, "expense")}</p><p class="num">${rupiah(tot.expense)}</p></div>
    <div class="card"><p class="muted">${t(lang, "remaining")}</p><p class="num">${rupiah(tot.remaining)}</p></div>
    <div class="card span2">
      <h2>${t(lang, "vsOct")}</h2>
      <p>${t(lang, "octIncome")}: ${rupiah(oct.income)} → ${rupiah(tot.income)} (${tot.income >= oct.income ? "+" : ""}${rupiah(tot.income - oct.income)})</p>
      <p>${t(lang, "octExpense")}: ${rupiah(oct.expense)} → ${rupiah(tot.expense)} (${diff <= 0 ? "" : "+"}${rupiah(diff)})</p>
      <p>${diff <= 0
        ? (lang === "en" ? `Spending fell by ${rupiah(-diff)} vs October — well done.` : `Pengeluaran turun ${rupiah(-diff)} dibanding Oktober — bagus sekali.`)
        : (lang === "en" ? `Spending rose by ${rupiah(diff)} vs October.` : `Pengeluaran naik ${rupiah(diff)} dibanding Oktober.`)}</p>
    </div>
    <div class="card span2">
      <h2>${t(lang, "biggest")}</h2>
      ${barChart(biggest.map((c) => ({ label: catName(lang, c.id), value: actual[c.id], max: actual[biggest[0].id], status: statusOf(actual[c.id], state.budgets[c.id]) })))}
      <p class="muted small">${lang === "en" ? "October by category: " : "Oktober per kategori: "}${CATEGORIES.map((c) => `${catName(lang, c.id)} ${rupiahShort(oct.byCategory[c.id])}`).join(" · ")}</p>
    </div>
    <div class="card span2">
      <h2>${t(lang, "summary")}</h2>
      <p>${lang === "en"
        ? `In November the Anggrek family earned ${rupiah(tot.income)}, spent ${rupiah(tot.expense)}, and kept ${rupiah(tot.remaining)}. The budget plan was ${rupiah(tot.planned)}, leaving ${rupiah(tot.unallocated)} unallocated.`
        : `Bulan November, Keluarga Anggrek berpenghasilan ${rupiah(tot.income)}, mengeluarkan ${rupiah(tot.expense)}, dan menyisakan ${rupiah(tot.remaining)}. Rencana anggaran ${rupiah(tot.planned)}, sisa tak teralokasi ${rupiah(tot.unallocated)}.`}</p>
      <p><button class="btn primary" id="export-csv">${t(lang, "exportCsv")}</button>
      <button class="btn" id="print-btn">${t(lang, "print")}</button>
      <button class="btn danger" id="reset-btn">${t(lang, "reset")}</button></p>
    </div>
  </section>`;
}
