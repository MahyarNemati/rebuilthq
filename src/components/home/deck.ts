// Shared by the rows of cards that are swiped on a phone.

export function centerOf(row: HTMLElement) {
  const middle = row.scrollLeft + row.clientWidth / 2;
  let best = 0, gap = Infinity;
  [...row.children].forEach((c, i) => {
    const el = c as HTMLElement, away = Math.abs(el.offsetLeft + el.offsetWidth / 2 - middle);
    if (away < gap) { gap = away; best = i; }
  });
  return best;
}

export function slideTo(row: HTMLElement | null, n: number, still: boolean) {
  const el = row?.children[n] as HTMLElement | undefined;
  if (row && el) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: still ? "auto" : "smooth" });
}
