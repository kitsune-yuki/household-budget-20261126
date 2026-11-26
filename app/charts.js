// Grafik SVG digambar tangan — tanpa library. Dua visualisasi saja:
// batang horizontal per kategori + donut pembagian pengeluaran.

import { rupiahShort, pct } from "./format.js";

const COLORS = ["#0e7a4d", "#e07830", "#2f7fc1", "#8a5fc0", "#c2437a", "#7a8a2e", "#b7791f", "#4d9b8a", "#8a6d4b"];

export function barChart(rows) {
  // rows: [{label, value, max, status}]
  const max = Math.max(1, ...rows.map((r) => r.max));
  const bars = rows.map((r, i) => {
    const w = Math.max(2, Math.round((r.value / max) * 100));
    // Batang memakai aksen emerald; hanya overbudget yang merah koral.
    // Status kuning/hijau tetap tampil di halaman Anggaran (badge + progress).
    const color = r.status === "over" ? "var(--bad)" : "var(--accent)";
    return `<div class="bar-row">
      <div class="bar-label">${r.label}</div>
      <div class="bar-track"><div class="bar-fill" style="width:${w}%;background:${color}"></div></div>
      <div class="bar-value">${rupiahShort(r.value)}</div>
    </div>`;
  }).join("");
  return `<div class="bars" role="img" aria-label="Grafik batang pengeluaran per kategori">${bars}</div>`;
}

export function donutChart(slices, total) {
  // slices: [{label, value, color}] — cincin SVG dengan stroke-dasharray.
  const R = 70, C = 2 * Math.PI * R;
  let offset = 0;
  const rings = slices.map((s, i) => {
    const frac = total ? s.value / total : 0;
    const len = Math.max(0, frac * C - (frac > 0 ? 2 : 0));
    const el = `<circle cx="90" cy="90" r="${R}" fill="none" stroke="${COLORS[i % COLORS.length]}" stroke-width="26"
      stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += frac * C;
    return el;
  }).join("");
  const legend = slices.map((s, i) =>
    `<div class="legend-row"><span class="dot" style="background:${COLORS[i % COLORS.length]}"></span>
     <span>${s.label}</span><b>${pct(s.value, total)}%</b></div>`).join("");
  return `<div class="donut-wrap">
    <svg viewBox="0 0 180 180" width="180" height="180" role="img" aria-label="Donut pembagian pengeluaran">
      <circle cx="90" cy="90" r="${R}" fill="none" stroke="var(--track)" stroke-width="26" />
      ${rings}
      <text x="90" y="86" text-anchor="middle" class="donut-num">${rupiahShort(total)}</text>
      <text x="90" y="106" text-anchor="middle" class="donut-cap">Total keluar</text>
    </svg>
    <div class="legend">${legend}</div>
  </div>`;
}

export function progressBar(value, max) {
  const p = Math.min(100, Math.round((value / Math.max(1, max)) * 100));
  const cls = value > max ? "over" : p >= 80 ? "near" : "ok";
  return `<div class="progress"><div class="progress-fill ${cls}" style="width:${Math.min(100, p)}%"></div></div>`;
}
