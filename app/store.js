// State + persistence. Semua perubahan pengguna tersimpan di localStorage
// (kunci "ark-v1"). Benih dari data.js dipakai saat pertama kali dibuka.
// Fungsi murni untuk hitung total — dipakai semua halaman supaya angkanya
// selalu sama di mana pun ditampilkan.

import { CATEGORIES, SEED_BILLS, SEED_GOALS, SEED_TRANSACTIONS, SAVINGS_TARGET } from "./data.js";

const KEY = "ark-v1";

function clone(x) { return JSON.parse(JSON.stringify(x)); }

export function defaultState() {
  return {
    transactions: clone(SEED_TRANSACTIONS),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    bills: clone(SEED_BILLS),
    goals: clone(SEED_GOALS),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const s = JSON.parse(raw);
    if (!Array.isArray(s.transactions) || !s.budgets) return defaultState();
    return s;
  } catch { return defaultState(); }
}

export function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* penuh: abaikan */ }
}

export function resetState() {
  const s = defaultState();
  saveState(s);
  return s;
}

export function totals(state) {
  const income = state.transactions.filter((r) => r.type === "masuk").reduce((s, r) => s + r.amount, 0);
  const expense = state.transactions.filter((r) => r.type === "keluar").reduce((s, r) => s + r.amount, 0);
  const budgetTotal = Object.values(state.budgets).reduce((s, v) => s + v, 0);
  return {
    income, expense, remaining: income - expense,
    budgetTotal, planned: budgetTotal + SAVINGS_TARGET,
    unallocated: income - budgetTotal - SAVINGS_TARGET,
  };
}

export function actualByCategory(state) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const r of state.transactions) {
    if (r.type === "keluar" && out[r.category] !== undefined) out[r.category] += r.amount;
  }
  return out;
}

export function addTransaction(state, tx) {
  const id = "u" + String(state.transactions.length + 1) + "-" + String(tx.amount);
  const row = { id, date: tx.date, type: tx.type, category: tx.category, note: tx.note, amount: tx.amount };
  state.transactions.push(row);
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  saveState(state);
  return row;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((r) => r.id !== id);
  saveState(state);
}

export function setBudget(state, catId, amount) {
  state.budgets[catId] = Math.max(0, Math.round(amount) || 0);
  saveState(state);
}

export function markBillPaid(state, billId) {
  const b = state.bills.find((x) => x.id === billId);
  if (b) { b.paid = true; saveState(state); }
}

export function addSaving(state, goalId, amount) {
  const g = state.goals.find((x) => x.id === goalId);
  if (g) { g.saved = Math.min(g.target, g.saved + Math.max(0, Math.round(amount) || 0)); saveState(state); }
  return g;
}

export function statusOf(actual, budget) {
  if (actual > budget) return "over";
  if (actual >= budget * 0.8) return "near";
  return "ok";
}
