// Live input formatting for the consultation form.

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export function formatEmail(v: string) {
  return v.replace(/\s+/g, "").toLowerCase();
}

/** Capitalize the first letter of every word, collapse repeated spaces. */
export function formatName(v: string) {
  return v
    .replace(/^\s+/, "")
    .replace(/\s{2,}/g, " ")
    .replace(/(^|[\s'’])([a-zà-ÿ])/g, (_, p: string, c: string) => p + c.toUpperCase());
}

export function formatFirm(v: string) {
  const s = v.replace(/^\s+/, "").replace(/\s{2,}/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** US numbers as (555) 123 4567; numbers starting with + are kept international. */
export function formatPhone(v: string) {
  if (v.trim().startsWith("+")) {
    const d = v.replace(/\D/g, "").slice(0, 15);
    return "+" + d.replace(/(\d{1,3})(\d{0,3})(\d{0,4})(\d{0,5})/, (_, a, b, c, e) => [a, b, c, e].filter(Boolean).join(" "));
  }
  let d = v.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length === 0) return "";
  if (d.length <= 3) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)} ${d.slice(6)}`;
}

export const phoneDigits = (v: string) => v.replace(/\D/g, "").length;

export function formatWebsite(v: string) {
  return v.replace(/\s+/g, "").replace(/^https?:\/\//i, "").toLowerCase();
}

/** "houston, tx" becomes "Houston, TX". */
export function formatCity(v: string) {
  const s = formatName(v);
  return s.replace(/,\s*([a-z]{2})$/i, (_, st: string) => `, ${st.toUpperCase()}`);
}
