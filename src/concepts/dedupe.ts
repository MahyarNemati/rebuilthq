// The working part of the Samefold example: read a pasted table, find rows that are the same customer, merge them.
// It all runs in the visitor's browser. Nothing is sent anywhere.

export type Table = { head: string[]; rows: string[][] };
export type Group = { rows: number[]; why: string; merged: string[] };
export type Found = Table & { groups: Group[]; keys: { name: number[]; mail: number; phone: number } };

export function readTable(text: string): Table {
  const first = text.split(/\r?\n/, 1)[0] ?? "";
  const cut = ["\t", ";", ","].sort((a, b) => first.split(b).length - first.split(a).length)[0];
  const out: string[][] = [];
  let row: string[] = [], cell = "", quoted = false;
  const endCell = () => { row.push(cell.trim()); cell = ""; };
  const endRow = () => { endCell(); if (row.some(Boolean)) out.push(row); row = []; };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c !== '"') cell += c; else if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
    else if (c === '"' && !cell.trim()) { quoted = true; cell = ""; }
    else if (c === cut) endCell();
    else if (c === "\n") endRow();
    else if (c !== "\r") cell += c;
  }
  endRow();
  const wide = Math.max(1, ...out.map((r) => r.length));
  const full = out.map((r) => [...r, ...Array<string>(wide - r.length).fill("")]);
  const named = full.length > 1 && !full[0].some((c) => /@|\d{3}/.test(c));
  return { head: named ? full[0] : full[0]?.map((_, i) => `Column ${i + 1}`) ?? [], rows: named ? full.slice(1) : full };
}

const SHORT: Record<string, string> = { bob: "robert", rob: "robert", bill: "william", will: "william", liz: "elizabeth", beth: "elizabeth", mike: "michael", kate: "katherine", katie: "katherine", dave: "david", jim: "james", jen: "jennifer", tom: "thomas", tony: "anthony", sam: "samuel", dan: "daniel", chris: "christopher", steve: "steven", stephen: "steven", alex: "alexander", nick: "nicholas", matt: "matthew", joe: "joseph" };
const NOISE = new Set(["inc", "llc", "ltd", "co", "corp", "the", "mr", "mrs", "ms", "dr", "and"]);
const nameKey = (v: string) => v.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter((w) => w && !NOISE.has(w)).map((w) => SHORT[w] ?? w).sort().join(" ");
const mailKey = (v: string) => {
  const [user, host] = v.toLowerCase().trim().split("@");
  if (!host) return "";
  const plain = user.split("+")[0];
  return `${/^(gmail|googlemail)\.com$/.test(host) ? plain.replace(/\./g, "") : plain}@${host}`;
};
const phoneKey = (v: string) => { const d = v.replace(/\D/g, ""); return d.length >= 7 ? d.slice(-10) : ""; };

function apart(a: string, b: string) { // letters to change to turn one into the other
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
const alike = (a: string, b: string) => a.length > 4 && b.length > 4 && (a === b || apart(a, b) <= (Math.max(a.length, b.length) > 9 ? 2 : 1));

export function findSame({ head, rows }: Table): Found {
  const col = (label: RegExp, value?: RegExp) => {
    const byName = head.findIndex((h) => label.test(h));
    return byName >= 0 || !value ? byName : head.findIndex((_, i) => rows.filter((r) => value.test(r[i])).length > rows.length / 2);
  };
  const mail = col(/mail/i, /@/), phone = col(/phone|tel|mobile|cell/i, /^[\d\s().+-]{7,}$/);
  const named = head.map((h, i) => (/name|customer|client|contact|company|first|last/i.test(h) && i !== mail && i !== phone ? i : -1)).filter((i) => i >= 0);
  const name = named.length ? named : head.map((_, i) => i).filter((i) => i !== mail && i !== phone).slice(0, 1);
  const rest = head.map((_, i) => i).filter((i) => i !== mail && i !== phone && !name.includes(i));

  const k = rows.map((r) => ({ n: nameKey(name.map((i) => r[i]).join(" ")), m: mail >= 0 ? mailKey(r[mail]) : "", p: phone >= 0 ? phoneKey(r[phone]) : "", rest: rest.map((i) => r[i].toLowerCase()).filter(Boolean) }));
  const boss = rows.map((_, i) => i), why = new Map<number, Set<string>>();
  const top = (i: number): number => (boss[i] === i ? i : (boss[i] = top(boss[i])));
  for (let a = 0; a < rows.length; a++) for (let b = a + 1; b < rows.length; b++) {
    const reasons: string[] = [];
    if (k[a].m && k[a].m === k[b].m) reasons.push("same email");
    if (k[a].p && k[a].p === k[b].p) reasons.push("same phone");
    const near = alike(k[a].n, k[b].n);
    // A name alone is not proof. Two people called Maria Lopez need something else in common.
    if (near && !reasons.length && k[a].rest.some((v) => k[b].rest.includes(v)) && !(k[a].m && k[b].m && k[a].p && k[b].p)) reasons.push("same place");
    // A shared office phone with two different names is two people.
    if (!reasons.length || (!near && reasons.length === 1 && reasons[0] === "same phone")) continue;
    if (near) reasons.unshift(k[a].n === k[b].n ? "same name" : "nearly the same name");
    const ra = top(a), rb = top(b), all = new Set([...(why.get(ra) ?? []), ...(why.get(rb) ?? []), ...reasons]);
    boss[rb] = ra; why.set(ra, all);
  }
  const sets = new Map<number, number[]>();
  rows.forEach((_, i) => sets.set(top(i), [...(sets.get(top(i)) ?? []), i]));
  const groups = [...sets.entries()].filter(([, g]) => g.length > 1).map(([r, g]) => ({
    rows: g, why: [...(why.get(r) ?? [])].filter((w, _, all) => !(w === "nearly the same name" && all.includes("same name"))).join(", "),
    merged: head.map((_, c) => g.map((i) => rows[i][c]).reduce((best, v) => (score(v) > score(best) ? v : best), "")),
  }));
  return { head, rows, groups, keys: { name, mail, phone } };
}
// Keep the fullest version of each value, and prefer one that isn't shouting.
const score = (v: string) => v.length + (v && v === v.toUpperCase() && /[A-Z]{3}/.test(v) ? -3 : 0) + (/[A-Z][a-z]/.test(v) ? 2 : 0) - (/\+[^@]*@/.test(v) ? 30 : 0);

export const toCsv = (rows: string[][]) => rows.map((r) => r.map((c) => (/[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c)).join(",")).join("\r\n");
