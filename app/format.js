// Format Rupiah, tanggal, dan persen — tanpa dependensi, tanpa network.

export function rupiah(n) {
  const v = Math.round(Number(n) || 0);
  return "Rp " + v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function rupiahShort(n) {
  const v = Number(n) || 0;
  if (Math.abs(v) >= 1000000) return "Rp " + (v / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 2 }) + " jt";
  if (Math.abs(v) >= 1000) return "Rp " + Math.round(v / 1000) + " rb";
  return rupiah(v);
}

const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatDate(iso, lang) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = lang === "en" ? MONTHS_EN : MONTHS_ID;
  return `${d} ${months[m - 1]} ${y}`;
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
